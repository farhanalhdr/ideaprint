import { Paper } from "@/components/atoms/paper";
import { SectionHeading } from "@/components/atoms/section-heading";
import { QuestionExample } from "@/components/molecules/question-example";
import type { Messages } from "@/messages/en";

export function AskSection({ title, intro, examples }: Messages["ask"]) {
  return (
    <section id="how-it-works" className="scroll-mt-10 lg:scroll-mt-16 bg-mist [--band:var(--color-sky)] lg:bg-sky">
      <Paper className="narrow-width py-16 lg:py-14.5">
        <SectionHeading title={title} intro={intro} />
        <ul className="mt-4 space-y-6 lg:mt-8.5 lg:space-y-5.5">
          {examples.map((example, index) => (
            <QuestionExample
              key={example.question}
              side={index % 2 === 0 ? "left" : "right"}
              tone={index === 0 ? "ink" : "cream"}
              className={index > 1 ? "max-lg:hidden" : ""}
              {...example}
            />
          ))}
        </ul>
      </Paper>
    </section>
  );
}
