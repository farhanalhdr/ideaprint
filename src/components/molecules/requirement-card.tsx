import { Pill } from "@/components/atoms/pill";

type Criterion = { label: string; text: string };

type RequirementCardProps = {
  code: string;
  priority: string;
  text: string;
  given: Criterion;
  when: Criterion;
  then: Criterion;
};

export function RequirementCard({ code, priority, text, given, when, then }: RequirementCardProps) {
  const criteria = [
    { ...given, row: "bg-paper", accent: "text-blue" },
    { ...when, row: "bg-paper", accent: "text-blue" },
    { ...then, row: "bg-mint-tint", accent: "text-mint-deep" },
  ];

  return (
    <div className="enter-rise relative rounded-[2.25rem] bg-white p-5 pb-12 text-ink sm:p-8 sm:pb-13">
      <div className="flex flex-wrap items-center justify-between gap-3 sm:px-2 sm:pt-1">
        <p className="font-display text-3xl font-semibold text-blue sm:text-4xl">{code}</p>
        <Pill tone="amber" className="min-h-10 px-6 text-[0.9375rem] font-bold!">
          {priority}
        </Pill>
      </div>
      <p className="mt-6 text-xl leading-[1.4] font-semibold sm:px-2 sm:text-2xl">{text}</p>
      <dl className="mt-8 space-y-3 text-[1.0625rem]">
        {criteria.map(({ label, text: detail, row, accent }, index) => (
          <div
            key={label}
            style={{ ["--wait" as string]: `${350 + index * 130}ms` }}
            className={`enter-rise flex gap-4 rounded-[1.25rem] px-5 py-6 sm:gap-0 sm:px-6 sm:py-7 ${row}`}
          >
            <dt className={`w-12 shrink-0 font-bold sm:w-20 ${accent}`}>{label}</dt>
            <dd className="leading-normal text-balance">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
