"use client";

import { useRef } from "react";
import { PaperRows } from "@/components/molecules/paper-rows";
import type { PaperRow } from "@/hooks/interview-state";
import type { Messages } from "@/messages/en";

type PrdSheetProps = {
  projectTitle: string;
  progressLabel: string;
  rows: PaperRow[];
  texts: Messages["interview"]["paper"];
  className?: string;
};

export function PrdSheet({ projectTitle, progressLabel, rows, texts, className = "" }: PrdSheetProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className={className}>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="pressable h-11 rounded-full bg-white px-5 text-16 font-bold text-ink"
      >
        {texts.open}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="prd-sheet-title"
        className="focus-on-light m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-deep text-ink open:flex open:flex-col"
      >
        <div className="flex h-14 shrink-0 items-center justify-between gap-4 px-5 text-white">
          <p className="flex min-w-0 items-center gap-3 font-bold">
            <span aria-hidden="true" className="size-5 shrink-0 -rotate-8 rounded-md bg-accent" />
            <span className="truncate">{projectTitle}</span>
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="pressable focus-on-dark h-11 shrink-0 rounded-full bg-white px-5 text-16 font-bold text-ink"
          >
            {texts.close}
          </button>
        </div>
        <p className="-mb-6 h-18 shrink-0 rounded-t-[1.75rem] bg-teal px-5 pt-3 font-semibold text-white">{progressLabel}</p>
        <div className="enter-sheet grow rounded-t-3xl bg-white pt-6.5 pb-10">
          <div className="narrow-width overflow-x-clip">
            <h2 id="prd-sheet-title" className="font-display text-31 leading-[1.2] font-semibold">
              {texts.title}
            </h2>
            <PaperRows rows={rows} texts={texts} isSheet />
          </div>
        </div>
      </dialog>
    </div>
  );
}
