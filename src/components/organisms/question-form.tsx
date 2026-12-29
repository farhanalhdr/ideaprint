import { useEffect, useRef, type FormEvent } from "react";
import { Notice } from "@/components/atoms/notice";
import { TextButton } from "@/components/atoms/text-button";
import { AnswerOption } from "@/components/molecules/answer-option";
import { OwnAnswer } from "@/components/molecules/own-answer";
import { ownAnswerLimit } from "@/contracts/interview";
import type { Interview } from "@/hooks/use-interview";
import type { Messages } from "@/messages/en";

type QuestionFormProps = { interview: Interview; texts: Messages["interview"] };

function findPrimary({ phase, mode, choice, retry, next, send }: Interview, actions: QuestionFormProps["texts"]["actions"]) {
  if (phase === "saving") return { label: actions.saving };
  if (phase === "thinking") return { label: actions.thinking };
  if (phase === "offline") return { label: actions.waiting };
  if (phase === "failed") return { label: actions.retry, run: retry };
  if (mode === "answered") return { label: actions.next, run: next };
  return { label: mode === "new" ? actions.next : actions.save, run: choice ? send : undefined };
}

function findHint({ phase, mode, choice, draft, isFinished }: Interview, hints: QuestionFormProps["texts"]["hints"]) {
  if (phase === "saving") return hints.saving;
  if (phase === "thinking") return hints.thinking;
  if (isFinished) return hints.finished;
  if (draft.text.length >= ownAnswerLimit) return hints.limit.replace("{limit}", ownAnswerLimit.toLocaleString("en"));
  return phase === "idle" && mode === "new" && !choice ? hints.choose : "";
}

export function QuestionForm({ interview, texts }: QuestionFormProps) {
  const { question, choice, draft, mode, phase, isWaiting, isLeaving, earlierOptionId } = interview;
  const { actions } = texts;
  const primary = findPrimary(interview, actions);
  const hint = findHint(interview, texts.hints);
  const reviewNote = phase === "idle" && (mode === "changed" || mode === "skipped") ? texts.reviewNotes[mode] : "";
  const isOwnChosen = choice !== null && choice.optionId === null;
  const isFailed = phase === "failed";
  const canGoBack = interview.current > 1 && phase !== "saving";
  const canLeave = phase === "idle" || phase === "failed" || phase === "thinking";

  const heading = useRef<HTMLHeadingElement>(null);
  const shownQuestion = useRef(question.id);

  useEffect(() => {
    if (shownQuestion.current === question.id) return;
    shownQuestion.current = question.id;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [question.id]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isLeaving) primary.run?.();
  }

  return (
    <form
      key={question.id}
      onSubmit={handleSubmit}
      data-leaving={isLeaving ? "" : undefined}
      className="enter-question mt-5 lg:mt-7"
    >
      <h1
        id="question"
        ref={heading}
        tabIndex={-1}
        className="font-display text-31 leading-[1.1] font-semibold text-balance text-white outline-none lg:min-h-[2.2em] lg:w-[calc(116.66%+0.2rem)] lg:text-39 xl:text-49 min-[110rem]:text-76"
      >
        {question.text}
      </h1>
      <div className={`flex items-center lg:min-h-21.5 lg:py-3 ${reviewNote ? "py-6.5" : "min-h-12"}`}>
        {reviewNote && (
          <p className="w-full rounded-[1.125rem] bg-cream px-5 py-3.5 font-semibold text-ink">{reviewNote}</p>
        )}
      </div>
      <fieldset aria-labelledby="question" disabled={isWaiting || isLeaving} className="flex min-w-0 flex-col gap-2 lg:gap-4">
        {question.options.map((option) => {
          const isChosen = choice?.optionId === option.id;
          if (isFailed && !isChosen) return null;
          return (
            <div key={option.id} className={isWaiting && !isChosen ? "opacity-40" : ""}>
              <AnswerOption
                option={option}
                topic={question.topicLabel}
                earlierLabel={mode === "changed" && option.id === earlierOptionId ? texts.earlierAnswer : undefined}
                goesInto={texts.paper.goesInto}
                isChosen={isChosen}
                onPick={interview.pick}
              />
            </div>
          );
        })}
        {(!isFailed || isOwnChosen) && (
          <div className={isWaiting && !isOwnChosen ? "opacity-40" : ""}>
            <OwnAnswer
              {...texts.ownAnswer}
              topic={question.topicLabel}
              text={draft.text}
              isChosen={isOwnChosen}
              onWrite={interview.write}
            />
          </div>
        )}
      </fieldset>
      {(phase === "failed" || phase === "offline") && (
        <div className="mt-3.5 lg:mt-4">
          <Notice {...texts.notices[phase]} />
        </div>
      )}
      <div className="mt-4 flex flex-col lg:mt-8">
        <p
          id="question-hint"
          className={`text-on-dark empty:hidden max-lg:mb-3 lg:order-last lg:mt-4 ${isWaiting ? "max-lg:hidden" : ""}`}
        >
          {hint}
        </p>
        <div className="flex flex-wrap items-center gap-x-9 gap-y-2.5 lg:gap-x-8">
          <button
            type="submit"
            aria-disabled={!primary.run}
            aria-describedby="question-hint"
            className={`h-14 w-full rounded-full px-11 text-20 font-bold lg:h-16 lg:w-auto lg:min-w-53 ${
              primary.run
                ? "pressable bg-accent text-ink"
                : `cursor-default bg-teal-dark ${phase === "idle" ? "text-on-dark" : "text-white"}`
            }`}
          >
            {primary.label}
          </button>
          {canGoBack && <TextButton label={actions.back} onClick={interview.back} />}
          {phase === "idle" && (mode === "new" || mode === "answered") && (
            <TextButton label={actions.skip} onClick={interview.skip} />
          )}
          {canLeave && mode === "changed" && (
            <TextButton label={actions.keepEarlier} onClick={interview.restore} className="max-lg:ml-auto" />
          )}
          {canLeave && mode === "skipped" && (
            <TextButton label={actions.leaveSkipped} onClick={interview.next} className="max-lg:ml-auto" />
          )}
          {canLeave && (mode === "new" || mode === "answered") && (
            <TextButton label={actions.draft} onClick={interview.finish} className="max-lg:ml-auto" />
          )}
        </div>
      </div>
    </form>
  );
}
