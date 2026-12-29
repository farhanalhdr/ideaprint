import { Paper } from "@/components/atoms/paper";
import { Pill } from "@/components/atoms/pill";
import { SectionHeading } from "@/components/atoms/section-heading";
import { RequirementCard } from "@/components/molecules/requirement-card";
import type { Messages } from "@/messages/en";

export function HandoffSection({ title, intro, exportLabel, formats, exportSentence, requirement }: Messages["handoff"]) {
  return (
    <section className="bg-ink [--band:var(--color-teal-mid)] lg:bg-teal-mid">
      <Paper className="narrow-width pt-15 pb-20 lg:py-14.5">
        <SectionHeading title={title} intro={intro} isOnDark className="text-white lg:max-w-175 lg:text-ink" />
        <div className="mt-7.5 lg:mt-12 lg:ml-[calc(50%-min(40.625rem,50vw-2.5rem))] lg:w-[min(81.25rem,100vw-5rem)]">
          <RequirementCard {...requirement} />
        </div>
        <p className="mt-7 font-semibold text-white lg:hidden">{exportSentence}</p>
        <div className="mt-13 hidden lg:block">
          <p className="text-20 font-semibold text-slate">{exportLabel}</p>
          <ul className="mt-2 flex flex-wrap gap-3">
            {formats.map((format, index) => (
              <li key={format}>
                <Pill tone={index === 0 ? "sky" : "mist"}>{format}</Pill>
              </li>
            ))}
          </ul>
        </div>
      </Paper>
    </section>
  );
}
