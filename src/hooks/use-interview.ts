import { useEffect, useEffectEvent, useReducer, useRef, useState } from "react";
import type { Question } from "@/contracts/interview";
import {
  buildPaper,
  findAnswerToSend,
  initialState,
  readStep,
  reduce,
  type InterviewAction,
  type InterviewState,
} from "./interview-state";
import { sendSampleAnswer } from "./send-sample-answer";

const leaveDuration = 120;

export function useInterview(questions: Question[]) {
  const [state, dispatch] = useReducer(
    (current: InterviewState, action: InterviewAction) => reduce(questions, current, action),
    initialState,
  );
  const [isLeaving, setIsLeaving] = useState(false);
  const latestRequest = useRef(0);
  const step = readStep(questions, state);
  const isWaiting = state.phase === "saving" || state.phase === "thinking";

  async function leave(action: InterviewAction) {
    if (isLeaving) return;
    setIsLeaving(true);
    await new Promise((resolve) => setTimeout(resolve, leaveDuration));
    dispatch(action);
    setIsLeaving(false);
  }

  async function send({ phase = "saving", skipped = false }: { phase?: "saving" | "thinking"; skipped?: boolean } = {}) {
    const answer = findAnswerToSend(questions, state, skipped);
    if (!answer || isWaiting || isLeaving) return;
    const request = ++latestRequest.current;
    dispatch({ type: "send", phase, skipped });
    const result = await sendSampleAnswer(answer);
    if (request !== latestRequest.current) return;
    if (result === "sent") await leave({ type: "advance" });
    else dispatch({ type: result === "offline" ? "disconnect" : "fail" });
  }

  function back() {
    latestRequest.current += 1;
    void leave({ type: "back" });
  }

  const resend = useEffectEvent(() => void send());

  useEffect(() => {
    if (state.phase !== "offline") return;
    window.addEventListener("online", resend);
    return () => window.removeEventListener("online", resend);
  }, [state.phase]);

  return {
    ...step,
    phase: state.phase,
    isFinished: state.isFinished,
    isWaiting,
    isLeaving,
    current: state.index + 1,
    reached: state.reached + 1,
    paper: buildPaper(questions, state),
    pick: (optionId: string) => dispatch({ type: "pick", optionId }),
    write: (text: string) => dispatch({ type: "write", text }),
    restore: () => dispatch({ type: "restore" }),
    finish: () => {
      latestRequest.current += 1;
      dispatch({ type: "finish" });
    },
    next: () => {
      dispatch({ type: "restore" });
      void leave({ type: "advance" });
    },
    send: () => void send(),
    retry: () => void send({ phase: "thinking" }),
    skip: () => void send({ skipped: true }),
    back,
  };
}

export type Interview = ReturnType<typeof useInterview>;
