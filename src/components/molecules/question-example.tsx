import { Icon } from "@/components/atoms/icon";
import { MotionGroup } from "@/components/atoms/motion-group";
import { Pill } from "@/components/atoms/pill";
import { StickyNote } from "@/components/atoms/sticky-note";

const styles = {
  amber: { tilt: "rotate-2", underline: "decoration-rose-deep" },
  rose: { tilt: "-rotate-2", underline: "decoration-ink" },
  mint: { tilt: "rotate-[1.5deg]", underline: "decoration-blue" },
};

export type QuestionExampleProps = {
  tone: keyof typeof styles;
  before: string;
  vague: string;
  after: string;
  question: string;
  options: string[];
};

export function QuestionExample({ tone, before, vague, after, question, options }: QuestionExampleProps) {
  const { tilt, underline } = styles[tone];

  return (
    <MotionGroup
      as="li"
      className="enter-rise flex flex-col items-center gap-5 rounded-panel bg-white p-5 lg:flex-row lg:gap-9 lg:py-6 lg:pr-8 lg:pl-8"
    >
      <StickyNote
        tone={tone}
        className={`enter-stick w-full px-5 py-6 text-xl lg:min-h-26 lg:flex-[464] lg:px-7 lg:text-[1.4375rem] ${tilt}`}
      >
        <span>
          {before}
          <span className={`underline decoration-wavy decoration-from-font underline-offset-4 ${underline}`}>{vague}</span>
          {after}
        </span>
      </StickyNote>
      <Icon name="arrow-right" className="enter-pop size-8 shrink-0 rotate-90 [--wait:220ms] text-blue lg:rotate-0" />
      <div className="enter-pop w-full origin-bottom-left rounded-card rounded-bl-md [--wait:320ms] bg-blue px-5 py-5 lg:min-h-34 lg:flex-[560] lg:px-7">
        <p className="text-xl font-semibold text-white lg:text-[1.375rem]">{question}</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {options.map((option, index) => (
            <li key={option} className="enter-rise" style={{ ["--wait" as string]: `${480 + index * 80}ms` }}>
              <Pill
                tone={index === 0 ? "mint" : "white"}
                className={`min-h-10.5 px-6 ${index === 0 ? "enter-pick [--wait:1150ms]" : ""}`}
              >
                {option}
              </Pill>
            </li>
          ))}
        </ul>
      </div>
    </MotionGroup>
  );
}
