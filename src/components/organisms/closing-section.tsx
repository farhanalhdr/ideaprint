import { MotionGroup } from "@/components/atoms/motion-group";
import { StickyNote } from "@/components/atoms/sticky-note";
import type { Messages } from "@/messages/en";

export function ClosingSection({ title, text, action, note, document }: Messages["closing"]) {
  return (
    <section className="shell pt-12 lg:pt-18">
      <MotionGroup className="relative overflow-hidden rounded-[2rem] bg-mint px-6 py-12 lg:min-h-86 lg:rounded-[3rem] lg:px-18 lg:py-16">
        <h2 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.2] font-semibold lg:-ml-1">{title}</h2>
        <p className="mt-3 text-lg lg:text-[1.375rem]">{text}</p>
        <a
          href="#idea"
          className="mt-6 inline-flex h-16 items-center rounded-panel bg-ink px-11 text-xl font-bold text-white transition-colors hover:bg-ink-raised"
        >
          {action}
        </a>
        <div aria-hidden="true" className="absolute top-0 right-0 hidden h-full w-86 md:block">
          <div className="absolute -top-35 left-11 size-115 rounded-full bg-mint-shade" />
          <StickyNote
            tone="amber"
            className="enter-stick absolute top-15 left-8 [--wait:150ms] h-24 w-56 origin-top-left rotate-7 px-8 text-[1.375rem] font-bold!"
          >
            {note}
          </StickyNote>
          <div className="enter-rise absolute top-42 left-21 [--wait:350ms] h-54 w-44 origin-top-left -rotate-6 rounded-[1.25rem] bg-white px-6 py-5">
            <p className="font-display text-[1.75rem] leading-tight font-semibold text-blue">{document}</p>
            <div className="mt-4 space-y-3">
              <div className="h-2.5 rounded-full bg-line" />
              <div className="h-2.5 w-4/5 rounded-full bg-line" />
              <div className="h-2.5 w-11/12 rounded-full bg-line" />
            </div>
          </div>
        </div>
      </MotionGroup>
    </section>
  );
}
