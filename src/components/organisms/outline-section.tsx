import { Paper } from "@/components/atoms/paper";
import { SectionHeading } from "@/components/atoms/section-heading";
import type { Messages } from "@/messages/en";

export function OutlineSection({ title, intro, features, cutLine, later }: Messages["outline"]) {
  return (
    <section className="hidden bg-cream [--band:var(--color-cream)] lg:block">
      <Paper className="pt-14.5 pb-26.5">
        <SectionHeading title={title} intro={intro} />
        <ol className="mt-8 space-y-2.5 text-25 font-bold">
          {features.map((feature, index) => (
            <li key={feature} className="scroll-rise flex min-h-20.5 items-center rounded-3xl bg-cream px-7.5">
              <span className="w-13.5 shrink-0 font-display text-31 leading-[1.2] font-semibold">{index + 1}</span>
              {feature}
            </li>
          ))}
        </ol>
        <div className="relative mt-7.5 flex h-14 items-center justify-center">
          <div aria-hidden="true" className="scroll-cut absolute left-[calc(50%-50vw)] h-0.75 w-screen cut-line" />
          <p className="relative flex h-full w-105 items-center justify-center rounded-full bg-ink text-20 font-bold text-white">
            {cutLine}
          </p>
        </div>
        <p className="mt-8 flex min-h-20.5 items-center rounded-3xl bg-cream-pale pr-7.5 pl-21 text-25 font-semibold text-slate">
          {later}
        </p>
      </Paper>
    </section>
  );
}
