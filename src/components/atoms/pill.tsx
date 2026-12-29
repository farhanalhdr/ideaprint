import type { ReactNode } from "react";

const tones = {
  mint: "bg-mint text-ink",
  white: "bg-white text-ink",
  amber: "bg-amber text-ink",
  dark: "bg-ink-raised text-white",
};

type PillProps = { tone: keyof typeof tones; className?: string; children: ReactNode };

export function Pill({ tone, className = "", children }: PillProps) {
  return (
    <span className={`inline-flex items-center rounded-pill font-semibold ${tones[tone]} ${className}`}>{children}</span>
  );
}
