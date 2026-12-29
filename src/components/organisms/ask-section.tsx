import { SectionHeading } from "@/components/atoms/section-heading";
import { QuestionExample } from "@/components/molecules/question-example";
import type { Messages } from "@/messages/en";

const tones = ["amber", "rose", "mint"] as const;

export function AskSection({ title, intro, examples, footnote }: Messages["ask"]) {
  return (
    <section id="how-it-works" className="shell -scroll-mt-10 py-16 lg:-scroll-mt-20 lg:pt-24 lg:pb-11">
      <SectionHeading title={title} intro={intro} size="large" />
      <ul className="mt-10 space-y-6">
        {examples.map((example, index) => (
          <QuestionExample key={example.question} tone={tones[index % tones.length]} {...example} />
        ))}
      </ul>
      <p className="mt-8 text-lg text-muted">{footnote}</p>
    </section>
  );
}
