import type { ReactNode } from "react";
import { Icon } from "@/components/atoms/icon";
import { StickyNote } from "@/components/atoms/sticky-note";
import { PrdPreview } from "@/components/molecules/prd-preview";
import type { Messages } from "@/messages/en";

type HeroProps = Messages["hero"] & { header: ReactNode; form: ReactNode };

export function Hero({ header, form, headlineStart, headlineEnd, intro, footnote, notes, preview }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white lg:min-h-240">
      <div className="shell absolute inset-x-0 top-0 hidden lg:block">
        <div aria-hidden="true" className="absolute -top-65 left-[calc(100%-27.75rem)] size-190 rounded-full bg-ink-glow" />
      </div>
      {header}
      <div className="shell relative">
        <div className="pt-12 lg:max-w-[calc(100%-26.5rem)] lg:pt-19">
          <h1 className="font-display text-[clamp(2.5rem,11.3vw,4.5rem)] leading-[1.18] font-semibold max-md:px-2 lg:-ml-1 lg:text-[clamp(4rem,6.94vw,6.25rem)] lg:leading-[1.12] lg:tracking-[-0.02em] lg:whitespace-nowrap">
            <span className="enter-rise block">{headlineStart}</span>
            <span className="enter-rise block text-mint [--wait:90ms]">{headlineEnd}</span>
          </h1>
          <p className="enter-rise mt-6 max-w-150 [--wait:180ms] text-[1.0625rem] leading-normal text-on-ink-muted max-md:px-2 lg:mt-9 lg:text-[1.375rem]">
            {intro}
          </p>
          <div className="enter-rise mt-7 [--wait:260ms] lg:mt-12">{form}</div>
          <p className="enter-rise mt-5 text-base [--wait:340ms] text-on-ink-muted max-md:px-2 lg:mt-7">{footnote}</p>
        </div>
        <div className="relative mx-auto mt-10 h-52 max-w-[22.375rem] lg:absolute lg:top-0 lg:right-6 lg:mt-0 lg:h-auto lg:w-100 lg:max-w-none">
          <StickyNote
            tone="amber"
            className="enter-stick absolute top-0 left-4 [--wait:500ms] h-18 w-55 origin-top-left rotate-5 px-5 text-[1.0625rem] lg:top-15 lg:left-8 lg:h-27 lg:w-72 lg:rotate-7 lg:px-7 lg:text-[1.3125rem]"
          >
            {notes[0]}
          </StickyNote>
          <StickyNote
            tone="rose"
            className="enter-stick absolute top-25 right-3 [--wait:680ms] h-17 w-49 origin-top-left -rotate-5 px-5 text-[1.0625rem] lg:top-54 lg:right-auto lg:left-35 lg:h-25 lg:w-68 lg:-rotate-6 lg:px-7 lg:text-[1.3125rem]"
          >
            {notes[1]}
          </StickyNote>
          <Icon name="arrow-down" className="enter-draw absolute top-83 left-45 [--wait:950ms] hidden size-11 text-mint lg:block" />
          <PrdPreview {...preview} className="enter-rise absolute top-104 left-2 [--group-wait:1100ms] hidden w-96 origin-top-left -rotate-2 lg:block" />
        </div>
      </div>
    </section>
  );
}
