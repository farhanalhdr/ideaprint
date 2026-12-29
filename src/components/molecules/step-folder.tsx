import { Icon } from "@/components/atoms/icon";

const tones = {
  done: "bg-white text-ink",
  next: "bg-surface text-cream",
  later: "bg-surface-dark text-sky",
};

type StepFolderProps = {
  tone: keyof typeof tones;
  number?: string;
  name: string;
  nameOnPhone?: string;
  detail: string;
};

export function StepFolder({ tone, number, name, nameOnPhone, detail }: StepFolderProps) {
  const mark = number ?? <Icon name="check" className="size-4.5 lg:size-5" />;

  return (
    <div className={`h-full rounded-t-3xl ${tones[tone]}`}>
      <p className={`flex h-full gap-2 px-5 pt-2 pb-2.5 font-bold lg:hidden ${tone === "done" ? "items-start" : "items-end"}`}>
        <span className="flex h-5.5 items-center">{mark}</span>
        {nameOnPhone ?? name}
      </p>
      <div className="sticky top-0 hidden h-[calc(100dvh-5.75rem)] flex-col items-center justify-between pt-6 pb-8 lg:flex">
        <span className="flex h-7 items-center text-20 font-bold">{mark}</span>
        <p className="flex min-h-0 rotate-180 items-center gap-4 [writing-mode:vertical-rl]">
          <span className="shrink-0 font-display text-31 leading-[1.2] font-semibold">{name}</span>
          <span className={`min-h-0 truncate ${tone === "done" ? "" : "text-on-dark"}`}>{detail}</span>
        </p>
      </div>
    </div>
  );
}
