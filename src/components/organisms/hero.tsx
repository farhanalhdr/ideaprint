import type { ReactNode } from "react";
import { Paper } from "@/components/atoms/paper";
import { HeroNotes } from "@/components/molecules/hero-notes";
import { PrdPreview } from "@/components/molecules/prd-preview";
import type { Messages } from "@/messages/en";

type HeroProps = Messages["hero"] & { form: ReactNode };

const headline =
  "font-display leading-[1.2] font-semibold whitespace-nowrap lg:text-center lg:text-[min(10.35vw,var(--text-149))] lg:tracking-[-0.05em]";

export function Hero({ form, headlineStart, headlineEnd, notes, preview }: HeroProps) {
  return (
    <section className="relative overflow-clip rounded-t-[1.75rem] bg-teal [--band:var(--color-teal)] lg:rounded-t-[2.5rem]">
      <HeroNotes notes={notes} />
      <div className="relative">
        <h1 className={`enter-rise px-5 pt-4.5 text-[min(12.5vw,var(--text-49))] text-white max-lg:text-center lg:pt-3.5 ${headline}`}>
          {headlineStart}
        </h1>
        <div className="enter-rise focus-on-dark mx-auto mt-28 w-[min(100%-1rem,40rem)] rounded-[2.25rem] bg-ink p-3 pb-7.5 [--rise:3rem] [--wait:160ms] lg:mt-34 lg:w-[min(67.5rem,100%-4.5rem)] lg:rounded-[3rem] lg:p-7 lg:pb-11">
          {form}
          <div aria-hidden="true" className="mt-5 h-4.5 rounded-full bg-surface lg:-mx-5 lg:mt-5 lg:h-6.5" />
        </div>
        <div className="relative -mt-9 overflow-clip lg:-mt-14.25">
          <Paper className="enter-print mx-auto w-[min(100%-4rem,37rem)] bg-white px-6 pt-12.5 pb-24 [--wait:560ms] lg:pt-12.75 lg:pb-19">
            <h2 className={`enter-rise text-[min(10vw,var(--text-39))] [--wait:820ms] max-lg:text-center lg:-mx-16 ${headline}`}>
              {headlineEnd}
            </h2>
            <PrdPreview {...preview} />
          </Paper>
        </div>
      </div>
    </section>
  );
}
