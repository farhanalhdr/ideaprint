type StepCardProps = { title: string; text: string; className: string };

export function StepCard({ title, text, className }: StepCardProps) {
  return (
    <li className={`scroll-rise -mb-8.5 min-h-32.5 rounded-[1.625rem] px-5.5 pt-4 last:mb-0 last:min-h-27.5 ${className}`}>
      <h3 className="font-display text-25 leading-[1.2] font-semibold">{title}</h3>
      <p className="mt-1.5 pb-10 text-16">{text}</p>
    </li>
  );
}
