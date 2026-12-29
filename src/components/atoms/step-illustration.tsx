import type { StaticImageData } from "next/image";
import check from "@/assets/images/step-check.svg";
import draft from "@/assets/images/step-draft.svg";
import idea from "@/assets/images/step-idea.svg";
import interview from "@/assets/images/step-interview.svg";
import outline from "@/assets/images/step-outline.svg";

export type StepName = "idea" | "interview" | "outline" | "draft" | "check";

const drawings: Record<StepName, StaticImageData> = { idea, interview, outline, draft, check };

export function StepIllustration({ name, className }: { name: StepName; className?: string }) {
  const { src } = drawings[name];

  return (
    <svg aria-hidden="true" viewBox="24 24 168 164" className={className}>
      <use href={`${src}#art`} />
      {name === "check" && <use href={`${src}#mark`} className="enter-draw [--wait:500ms]" />}
    </svg>
  );
}
