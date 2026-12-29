import { NavLink } from "@/components/atoms/nav-link";
import { Paper } from "@/components/atoms/paper";
import { SectionHeading } from "@/components/atoms/section-heading";
import type { Messages } from "@/messages/en";

type PricingSectionProps = Messages["pricing"] & { unavailable: string };

const priceStyle = "font-display text-49 leading-[1.2] font-semibold xl:text-61";

export function PricingSection({ title, free, pro, action, unavailable }: PricingSectionProps) {
  return (
    <section id="pricing" className="scroll-mt-16 hidden bg-ink pb-29.5 [--band:var(--color-ink)] lg:block">
      <Paper className="pt-13 pb-16">
        <SectionHeading title={title} />
        <div className="mt-9 mr-[calc(-5.625rem-min(8.125rem,(100vw-65rem)/2-1rem))] grid grid-cols-[19.375rem_1fr] gap-5 text-20 leading-[1.45]">
          <div className="min-h-65 rounded-4xl bg-mist px-8 py-7">
            <h3 className="font-bold">{free.name}</h3>
            <p className={priceStyle}>{free.price}</p>
            <p className="mt-5 max-w-42">{free.text}</p>
          </div>
          <div className="focus-on-dark flex items-end justify-between gap-6 rounded-4xl bg-teal px-9 py-7 text-white">
            <div className="self-start">
              <h3 className="font-bold">{pro.name}</h3>
              <p className={priceStyle}>{pro.price}</p>
              <p className="mt-7.5 max-w-80">{pro.text}</p>
            </div>
            <NavLink
              label={action}
              unavailableLabel={unavailable}
              className="flex h-15 shrink-0 items-center rounded-full bg-white px-8 font-bold text-ink"
            />
          </div>
        </div>
      </Paper>
      <div aria-hidden="true" className="relative mx-auto -mt-px w-[min(65rem,100%-7rem)] overflow-clip">
        <div className="scroll-tear h-6.5 torn-edge" />
      </div>
    </section>
  );
}
