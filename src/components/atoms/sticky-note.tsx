import type { ReactNode } from "react";

export const noteTones = { amber: "bg-amber", rose: "bg-rose", mint: "bg-mint" };

type StickyNoteProps = { tone: keyof typeof noteTones; className?: string; children: ReactNode };

export function StickyNote({ tone, className = "", children }: StickyNoteProps) {
  return (
    <p className={`flex items-center rounded-note font-semibold text-ink ${noteTones[tone]} ${className}`}>{children}</p>
  );
}
