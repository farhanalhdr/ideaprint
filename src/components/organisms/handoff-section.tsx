import { MotionGroup } from "@/components/atoms/motion-group";
import { Pill } from "@/components/atoms/pill";
import { StickyNote } from "@/components/atoms/sticky-note";
import { RequirementCard } from "@/components/molecules/requirement-card";
import type { Messages } from "@/messages/en";

export function HandoffSection({ title, intro, exportLabel, formats, requirement, note }: Messages["handoff"]) {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="shell grid gap-16 py-16 lg:grid-cols-[1fr_1.15fr] lg:py-26 xl:grid-cols-[30rem_37rem] xl:gap-28">
        <div className="lg:pt-10">
          <h2 className="font-display text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.12] font-semibold xl:-mr-8 xl:-ml-1">
            {title}
          </h2>
          <p className="mt-8 text-lg leading-[1.55] text-pretty text-on-ink-muted lg:mt-10 lg:text-[1.3125rem]">{intro}</p>
          <p className="mt-10 text-on-ink-muted lg:mt-13">{exportLabel}</p>
          <ul className="mt-3 flex max-w-90 flex-wrap gap-3 text-[1.0625rem]">
            {formats.map((format, index) => (
              <li key={format}>
                <Pill tone={index === 0 ? "mint" : "dark"} className="min-h-12 px-6">
                  {format}
                </Pill>
              </li>
            ))}
          </ul>
        </div>
        <MotionGroup className="relative self-start">
          <div aria-hidden="true" className="enter-turn absolute inset-0 -rotate-5 [--wait:250ms] rounded-[2.25rem] bg-blue" />
          <RequirementCard {...requirement} />
          <StickyNote
            tone="rose"
            className="enter-stick absolute right-2 -bottom-9 [--wait:950ms] h-18 rotate-6 px-8 text-2xl font-bold! xl:-right-18 xl:px-10"
          >
            {note}
          </StickyNote>
        </MotionGroup>
      </div>
    </section>
  );
}
