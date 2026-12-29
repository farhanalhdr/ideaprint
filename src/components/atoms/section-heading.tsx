type SectionHeadingProps = { title: string; intro?: string; isOnDark?: boolean; className?: string };

export function SectionHeading({ title, intro, isOnDark = false, className = "" }: SectionHeadingProps) {
  return (
    <div className={className}>
      <h2 className="font-display text-31 leading-[1.08] font-semibold lg:-ml-1 lg:text-[min(5.3vw,var(--text-76))] lg:tracking-[-0.01em]">
        {title}
      </h2>
      {intro && (
        <p className={`mt-5.5 text-16 lg:mt-4 lg:text-25 ${isOnDark ? "text-on-dark lg:hidden" : "text-slate"}`}>{intro}</p>
      )}
    </div>
  );
}
