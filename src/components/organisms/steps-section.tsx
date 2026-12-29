import { SectionHeading } from "@/components/atoms/section-heading";
import { StepCard } from "@/components/molecules/step-card";
import type { Messages } from "@/messages/en";

const order = ["idea", "interview", "outline", "draft", "check"] as const;

export function StepsSection({ title, intro, ...steps }: Messages["steps"]) {
  return (
    <section className="bg-white">
      <div className="shell py-16 lg:py-20">
        <SectionHeading title={title} intro={intro} size="medium" />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:mt-12 xl:grid-cols-5 xl:gap-7.5">
          {order.map((name) => (
            <StepCard key={name} name={name} {...steps[name]} />
          ))}
        </ol>
      </div>
    </section>
  );
}
