import { MotionGroup } from "@/components/atoms/motion-group";
import { StepIllustration, type StepName } from "@/components/atoms/step-illustration";

const styles: Record<StepName, { card: string; text: string; track: string; fill: string }> = {
  idea: { card: "bg-paper text-ink", text: "text-muted", track: "bg-line", fill: "w-1/5 bg-blue" },
  interview: { card: "bg-blue-tint text-ink xl:[--group-wait:110ms]", text: "text-ink", track: "bg-white", fill: "w-2/5 bg-blue" },
  outline: { card: "bg-blue text-white xl:[--group-wait:220ms]", text: "text-white", track: "bg-blue-soft", fill: "w-3/5 bg-mint" },
  draft: { card: "bg-ink text-white xl:[--group-wait:330ms]", text: "text-on-ink", track: "bg-ink-line", fill: "w-4/5 bg-mint" },
  check: { card: "bg-mint text-ink xl:[--group-wait:440ms]", text: "text-ink", track: "bg-ink", fill: "w-full bg-ink" },
};

export type StepCardProps = { name: StepName; title: string; text: string };

export function StepCard({ name, title, text }: StepCardProps) {
  const style = styles[name];

  return (
    <MotionGroup
      as="li"
      className={`enter-rise grid grid-cols-[6.5rem_1fr] items-center gap-x-5 gap-y-4 rounded-panel p-5 md:last:col-span-2 xl:flex xl:min-h-98 xl:flex-col xl:items-stretch xl:gap-0 xl:p-6 xl:last:col-span-1 ${style.card}`}
    >
      <StepIllustration name={name} className="w-full" />
      <div className="xl:mt-3 xl:grow">
        <h3 className="font-display text-2xl leading-tight font-semibold xl:text-3xl">{title}</h3>
        <p className={`mt-2 text-[1.0625rem] leading-normal ${style.text}`}>{text}</p>
      </div>
      <div aria-hidden="true" className={`col-span-2 h-2 overflow-hidden rounded-full xl:mt-4 ${style.track}`}>
        <div className={`enter-bar h-full rounded-full [--wait:350ms] ${style.fill}`} />
      </div>
    </MotionGroup>
  );
}
