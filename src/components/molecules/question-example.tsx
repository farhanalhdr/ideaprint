import { MotionGroup } from "@/components/atoms/motion-group";
import { StickyNote } from "@/components/atoms/sticky-note";

const sides = {
  left: {
    note: "scroll-from-left ml-1 self-start -rotate-2 xl:top-2.5 xl:left-[calc(-5.625rem-min(9.125rem,(100vw-65rem)/2-1rem))] xl:-rotate-3",
    card: "lg:ml-auto lg:rounded-[2rem] lg:rounded-bl-md",
  },
  right: {
    note: "scroll-from-right mr-1 self-end rotate-2 xl:top-9 xl:right-[calc(-5.625rem-min(10.75rem,(100vw-65rem)/2-1rem))] xl:rotate-3",
    card: "lg:rounded-[2rem] lg:rounded-br-md",
  },
};

type QuestionExampleProps = {
  side: keyof typeof sides;
  tone: "ink" | "cream";
  rough: string;
  question: string;
  options: string[];
  className?: string;
};

export function QuestionExample({ side, tone, rough, question, options, className = "" }: QuestionExampleProps) {
  const { note, card } = sides[side];

  return (
    <MotionGroup as="li" className={`relative flex flex-col ${className}`}>
      <StickyNote
        tone={tone}
        className={`relative z-10 -mb-5 px-4.5 py-3.5 pr-13 text-16 font-semibold lg:font-display lg:text-20 lg:leading-[1.2] xl:absolute xl:z-0 xl:mb-0 xl:px-7 xl:py-8 wide:px-8 wide:text-25 ${note}`}
      >
        {rough}
      </StickyNote>
      <div
        className={`scroll-rise relative rounded-3xl bg-teal px-5 pt-9 pb-6 text-white lg:w-full lg:max-w-160 lg:px-7 lg:pt-6.5 lg:pb-6.5 ${card}`}
      >
        <p className="text-16 font-bold lg:px-1 lg:text-25">{question}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5.5 gap-y-2 text-16 font-semibold lg:mt-4.5 lg:gap-2.5 lg:text-20 lg:text-ink">
          {options.map((option, index) => (
            <li
              key={option}
              className={`lg:flex lg:h-12.5 lg:items-center lg:rounded-full lg:px-5 ${
                index === 0 ? "enter-pick [--wait:350ms] lg:bg-accent lg:font-bold" : "lg:bg-white"
              }`}
            >
              {option}
            </li>
          ))}
        </ul>
      </div>
    </MotionGroup>
  );
}
