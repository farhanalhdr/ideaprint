import type { ReactNode } from "react";

type PaperProps = { className?: string; children: ReactNode };

export function Paper({ className = "", children }: PaperProps) {
  return (
    <div
      className={`lg:relative lg:mx-auto lg:w-[min(65rem,100%-7rem)] lg:holes lg:px-[clamp(4rem,6.25vw,5.625rem)] ${className}`}
    >
      {children}
    </div>
  );
}
