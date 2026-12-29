import { Icon } from "@/components/atoms/icon";

type PrdPreviewProps = {
  title: string;
  problemLabel: string;
  problem: string;
  storiesLabel: string;
  stories: string[];
  className?: string;
};

export function PrdPreview({ title, problemLabel, problem, storiesLabel, stories, className = "" }: PrdPreviewProps) {
  return (
    <figure aria-label={title} className={`rounded-card bg-white p-8 text-[1.0625rem] text-ink ${className}`}>
      <p className="font-display text-[1.625rem] leading-tight font-semibold">{title}</p>
      <p className="mt-6 font-bold text-blue">{problemLabel}</p>
      <p className="mt-1 leading-normal">{problem}</p>
      <p className="mt-6 font-bold text-blue">{storiesLabel}</p>
      <ul className="mt-1 leading-[1.9]">
        {stories.map((story, index) => (
          <li
            key={story}
            className="flex items-center gap-2"
            style={{ ["--wait" as string]: `${350 + index * 140}ms` }}
          >
            <Icon name="check" className="enter-draw size-3.5 shrink-0" />
            {story}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-6 space-y-3">
        <div className="enter-bar h-3 rounded-full bg-line [--wait:800ms]" />
        <div className="enter-bar h-3 w-3/4 rounded-full bg-line [--wait:900ms]" />
        <div className="enter-bar h-3 w-1/2 rounded-full bg-mint [--wait:1000ms]" />
      </div>
    </figure>
  );
}
