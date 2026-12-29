import type { ReactNode } from "react";

type InterviewProgressProps = {
  label: string;
  current: number;
  reached: number;
  estimated: number;
  children: ReactNode;
};

export function InterviewProgress({ label, current, reached, estimated, children }: InterviewProgressProps) {
  const share = (count: number) => ({ width: `${Math.min(100, (count / estimated) * 100)}%` });

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5 text-white lg:flex-nowrap lg:gap-x-11">
      <p className="font-semibold tabular-nums">{label}</p>
      {children}
      <div aria-hidden="true" className="relative h-1.75 w-full overflow-hidden rounded-full bg-teal-dark lg:h-2 lg:w-auto lg:grow">
        <span className="absolute inset-y-0 left-0 rounded-full bg-sky" style={share(reached)} />
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-accent motion-safe:transition-[width] motion-safe:duration-320 motion-safe:ease-soft"
          style={share(current)}
        />
      </div>
    </div>
  );
}
