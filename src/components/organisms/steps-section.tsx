import { SectionHeading } from "@/components/atoms/section-heading";
import { StepCard } from "@/components/molecules/step-card";
import type { Messages } from "@/messages/en";

const steps = [
  { name: "idea", tone: "bg-sky-pale" },
  { name: "interview", tone: "bg-teal text-white" },
  { name: "outline", tone: "bg-cream" },
  { name: "draft", tone: "bg-ink text-white" },
  { name: "check", tone: "bg-sky" },
] as const;

export function StepsSection({ title, ...texts }: Messages["steps"]) {
  return (
    <section className="bg-white lg:hidden">
      <div className="narrow-width py-16">
        <SectionHeading title={title} />
        <ol className="mt-8">
          {steps.map(({ name, tone }) => (
            <StepCard key={name} className={tone} {...texts[name]} />
          ))}
        </ol>
      </div>
    </section>
  );
}
