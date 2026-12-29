import type { Answer, Question } from "@/contracts/interview";

export type Draft = { optionId: string | null; text: string };
export type Choice = { optionId: string | null; preview: string };
export type Phase = "idle" | "saving" | "thinking" | "failed" | "offline";
export type Mode = "new" | "answered" | "changed" | "skipped";
export type PaperRow = {
  topic: string;
  label: string;
  text: string | null;
  status: "answered" | "skipped" | "current" | "pending";
};

export type InterviewState = {
  index: number;
  reached: number;
  answers: Record<string, Answer>;
  drafts: Record<string, Draft>;
  pending: Answer | null;
  phase: Phase;
  isFinished: boolean;
};

export type InterviewAction =
  | { type: "pick"; optionId: string }
  | { type: "write"; text: string }
  | { type: "restore" }
  | { type: "send"; phase: "saving" | "thinking"; skipped?: boolean }
  | { type: "fail" }
  | { type: "disconnect" }
  | { type: "advance" }
  | { type: "back" }
  | { type: "finish" };

export const initialState: InterviewState = {
  index: 0,
  reached: 0,
  answers: {},
  drafts: {},
  pending: null,
  phase: "idle",
  isFinished: false,
};

function toDraft(answer: Answer | undefined): Draft {
  return { optionId: answer?.optionIds[0] ?? null, text: answer?.text ?? "" };
}

function toAnswer(questionId: string, draft: Draft): Answer | null {
  if (draft.optionId) return { questionId, optionIds: [draft.optionId], text: null, skipped: false };
  const text = draft.text.trim();
  return text ? { questionId, optionIds: [], text, skipped: false } : null;
}

function isSame(first: Answer | null, second: Answer) {
  return first?.optionIds[0] === second.optionIds[0] && first?.text === second.text;
}

function describe(question: Question, answer: Answer | null): Choice | null {
  if (!answer || answer.skipped) return null;
  const option = question.options.find(({ id }) => id === answer.optionIds[0]);
  return { optionId: option?.id ?? null, preview: option?.preview ?? answer.text ?? "" };
}

function findMode(state: InterviewState, saved: Answer | undefined, selected: Answer | null): Mode {
  if (state.index >= state.reached || !saved) return "new";
  if (saved.skipped) return "skipped";
  return isSame(selected, saved) ? "answered" : "changed";
}

export function readStep(questions: Question[], state: InterviewState) {
  const question = questions[state.index];
  const saved = state.answers[question.id];
  const draft = state.drafts[question.id] ?? toDraft(saved);
  const selected = toAnswer(question.id, draft);
  return {
    question,
    draft,
    selected,
    choice: describe(question, selected),
    mode: findMode(state, saved, selected),
    earlierOptionId: saved?.optionIds[0] ?? null,
  };
}

export function findAnswerToSend(questions: Question[], state: InterviewState, skipped = false): Answer | null {
  const { question, selected } = readStep(questions, state);
  if (skipped) return { questionId: question.id, optionIds: [], text: null, skipped: true };
  if (state.phase === "offline") return state.pending;
  if (state.phase === "failed") return state.answers[question.id];
  return selected;
}

function edit(questions: Question[], state: InterviewState, change: Partial<Draft>): InterviewState {
  const { question, draft } = readStep(questions, state);
  const next = { ...draft, ...change };
  return {
    ...state,
    drafts: { ...state.drafts, [question.id]: next },
    pending: state.phase === "offline" ? (toAnswer(question.id, next) ?? state.pending) : null,
    isFinished: false,
  };
}

function withoutDraft(state: InterviewState, questionId: string) {
  return Object.fromEntries(Object.entries(state.drafts).filter(([id]) => id !== questionId));
}

function keepAnswer(state: InterviewState): InterviewState {
  if (!state.pending) return state;
  const { questionId, skipped } = state.pending;
  return {
    ...state,
    answers: { ...state.answers, [questionId]: state.pending },
    drafts: skipped ? withoutDraft(state, questionId) : state.drafts,
    pending: null,
  };
}

export function reduce(questions: Question[], state: InterviewState, action: InterviewAction): InterviewState {
  const { question } = readStep(questions, state);

  switch (action.type) {
    case "pick":
      return edit(questions, state, { optionId: action.optionId });
    case "write":
      return edit(questions, state, { optionId: null, text: action.text });
    case "restore":
      return { ...state, drafts: withoutDraft(state, question.id), pending: null };
    case "send":
      return {
        ...state,
        pending: findAnswerToSend(questions, state, action.skipped),
        phase: action.phase,
        isFinished: false,
      };
    case "fail":
      return { ...keepAnswer(state), phase: "failed" };
    case "disconnect":
      return { ...state, phase: "offline" };
    case "advance": {
      const isLast = state.index === questions.length - 1;
      const index = isLast ? state.index : state.index + 1;
      return {
        ...keepAnswer(state),
        index,
        reached: Math.max(state.reached, index),
        phase: "idle",
        isFinished: isLast,
      };
    }
    case "back":
      return { ...state, index: Math.max(0, state.index - 1), pending: null, phase: "idle", isFinished: false };
    case "finish":
      return { ...state, phase: "idle", isFinished: true };
  }
}

export function buildPaper(questions: Question[], state: InterviewState): PaperRow[] {
  const step = readStep(questions, state);
  return questions.map((question) => {
    const { topic, topicLabel: label } = question;
    if (question === step.question && step.choice) {
      return { topic, label, text: step.choice.preview, status: "current" };
    }
    const saved = state.answers[question.id];
    if (!saved) return { topic, label, text: null, status: "pending" };
    if (saved.skipped) return { topic, label, text: null, status: "skipped" };
    return { topic, label, text: describe(question, saved)?.preview ?? null, status: "answered" };
  });
}
