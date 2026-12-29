import type { Messages } from "@/messages/en";

const untilPositions = ["22%", "28%", "34%"];

export function RequirementCard({ code, text, given, when, then }: Messages["handoff"]["requirement"]) {
  const criteria = [given, when, then];

  return (
    <div className="rounded-[1.625rem] bg-white p-5.5 pb-8 lg:grid lg:grid-cols-[1fr_minmax(0,37.5rem)] lg:gap-x-10 lg:rounded-[2.5rem] lg:bg-ink lg:p-10 lg:text-white">
      <div className="lg:py-3 xl:pl-17.5">
        <p className="font-display text-25 leading-[1.2] font-semibold text-teal lg:text-49 lg:text-sky">{code}</p>
        <p className="mt-3 text-20 leading-[1.4] font-semibold lg:mt-6 lg:max-w-117.5 lg:text-25 lg:leading-[1.35] xl:text-31">
          {text}
        </p>
      </div>
      <dl className="mt-4 space-y-4 lg:mt-0 lg:space-y-2.5">
        {criteria.map(({ label, text: detail }, index) => (
          <div
            key={label}
            style={{ ["--until" as string]: untilPositions[index] }}
            className="scroll-rise flex text-16 leading-[1.875] lg:min-h-21 lg:items-center lg:rounded-3xl lg:bg-surface lg:px-7 lg:py-4 lg:text-20 lg:leading-normal lg:last:min-h-33 lg:last:bg-sky lg:last:font-semibold lg:last:text-ink"
          >
            <dt
              className={`w-15.5 shrink-0 font-bold text-teal lg:w-22.5 ${
                index === criteria.length - 1 ? "lg:text-ink" : "lg:text-sky"
              }`}
            >
              {label}
            </dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
