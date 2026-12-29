import type { ReactNode } from "react";

const tones = {
  ink: "bg-sky text-ink lg:bg-ink lg:text-white",
  cream: "bg-cream text-ink",
};

type StickyNoteProps = { tone: keyof typeof tones; className?: string; children: ReactNode };

export function StickyNote({ tone, className = "", children }: StickyNoteProps) {
  return <p className={`rounded-[0.875rem] lg:rounded-[1.25rem] ${tones[tone]} ${className}`}>{children}</p>;
}
