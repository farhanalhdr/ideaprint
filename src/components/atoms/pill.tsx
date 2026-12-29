import type { ReactNode } from "react";

const tones = {
  sky: "bg-sky",
  mist: "bg-mist",
};

type PillProps = { tone: keyof typeof tones; children: ReactNode };

export function Pill({ tone, children }: PillProps) {
  return (
    <span className={`inline-flex h-15 items-center rounded-full px-8 text-20 font-bold text-ink ${tones[tone]}`}>
      {children}
    </span>
  );
}
