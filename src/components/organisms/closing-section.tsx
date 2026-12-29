import { StickyNote } from "@/components/atoms/sticky-note";
import type { Messages } from "@/messages/en";

export function ClosingSection({ title, text, action, note, document }: Messages["closing"]) {
  return (
    <section className="bg-ink">
      <div className="overflow-clip rounded-t-4xl bg-sky lg:rounded-t-[3rem]">
        <div className="narrow-width pt-12 lg:page-width lg:pt-11 lg:pb-38">
          <h2 className="scroll-lift font-display text-[min(15.6vw,var(--text-61))] leading-[1.2] font-semibold lg:-ml-2.5 lg:text-[min(12.9vw,var(--text-186))] lg:tracking-[-0.03em]">
            {title}
          </h2>
          <p className="mt-2.5 text-16 lg:mt-17 lg:text-25">{text}</p>
          <a
            href="#idea"
            className="pressable mt-5 flex h-15 items-center justify-center rounded-full bg-accent text-20 font-bold lg:mt-8 lg:inline-flex lg:h-19 lg:px-11.5 lg:text-25"
          >
            {action}
          </a>
          <div aria-hidden="true" className="relative mt-9 h-55 lg:hidden">
            <div className="absolute top-16 left-[29%] h-50 w-47.5 rotate-4 rounded-[1.125rem] bg-white p-5">
              <p className="font-display text-31 leading-[1.2] font-semibold text-teal">{document}</p>
              <div className="mt-4 h-2.25 w-35 rounded-full bg-line" />
              <div className="mt-3.75 h-2.25 w-27.5 rounded-full bg-line" />
            </div>
            <StickyNote tone="cream" className="absolute top-0 left-[12.5%] -rotate-6 px-7 py-4.5 text-20 font-bold">
              {note}
            </StickyNote>
          </div>
        </div>
      </div>
    </section>
  );
}
