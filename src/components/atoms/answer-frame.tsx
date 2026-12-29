import type { ReactNode } from "react";

type AnswerFrameProps = {
  isChosen: boolean;
  idleTone: string;
  topic: string;
  preview: string;
  children: ReactNode;
};

export function AnswerFrame({ isChosen, idleTone, topic, preview, children }: AnswerFrameProps) {
  return (
    <div
      data-strip={isChosen ? "" : undefined}
      className={`relative z-10 rounded-3xl has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white lg:rounded-[1.75rem] ${
        isChosen
          ? "enter-extend bg-accent lg:-my-1 lg:grid lg:min-h-28 lg:w-[calc(200%+1.25rem)] lg:grid-cols-12 lg:gap-x-5"
          : idleTone
      }`}
    >
      <div className="min-w-0 lg:col-span-6 lg:grid lg:grid-cols-1">{children}</div>
      {isChosen && (
        <div aria-hidden="true" className="col-span-5 col-start-8 hidden px-5 py-3.5 text-ink lg:block xl:px-8">
          <p className="font-bold">{topic}</p>
          <p className="text-20 leading-[1.35] font-semibold wrap-anywhere whitespace-pre-line">{preview}</p>
        </div>
      )}
    </div>
  );
}
