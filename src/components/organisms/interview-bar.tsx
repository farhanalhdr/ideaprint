import Link from "next/link";
import type { Phase } from "@/hooks/interview-state";
import type { Messages } from "@/messages/en";

const lights: Record<Phase, string> = {
  idle: "bg-sky",
  saving: "bg-on-dark",
  thinking: "bg-sky",
  failed: "bg-sky",
  offline: "bg-accent",
};

type InterviewBarProps = {
  siteName: string;
  projectTitle: string;
  phase: Phase;
  statuses: Messages["interview"]["status"];
};

export function InterviewBar({ siteName, projectTitle, phase, statuses }: InterviewBarProps) {
  return (
    <header className="focus-on-dark flex h-14 items-center gap-3 px-5 text-white lg:h-18 lg:gap-0 lg:pr-5.5 lg:pl-8.5">
      <Link href="/" className="flex shrink-0 items-center gap-2 rounded-lg lg:w-44.5">
        <span aria-hidden="true" className="size-5 -rotate-8 rounded-md bg-accent lg:size-5.5" />
        <span className="sr-only font-display text-25 leading-[1.2] font-semibold lg:not-sr-only">{siteName}</span>
      </Link>
      <p className="truncate font-bold lg:mt-3.5 lg:h-14.5 lg:max-w-80 lg:rounded-t-[1.25rem] lg:bg-teal lg:px-6.5 lg:pt-4.5">
        {projectTitle}
      </p>
      <p role="status" className="ml-auto flex shrink-0 items-center gap-2 text-on-dark">
        <span aria-hidden="true" className={`hidden size-2.25 rounded-full lg:block ${lights[phase]}`} />
        {statuses[phase]}
      </p>
    </header>
  );
}
