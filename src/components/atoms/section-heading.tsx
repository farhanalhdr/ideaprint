type SectionHeadingProps = { title: string; intro: string; size: "large" | "medium" };

const sizes = {
  large: "text-[clamp(2.25rem,5.2vw,4rem)]",
  medium: "text-[clamp(2.25rem,4.6vw,3.5rem)]",
};

export function SectionHeading({ title, intro, size }: SectionHeadingProps) {
  return (
    <>
      <h2 className={`font-display leading-tight font-semibold text-balance md:-ml-1 ${sizes[size]}`}>{title}</h2>
      <p className="mt-3 text-lg text-muted md:text-[1.3125rem]">{intro}</p>
    </>
  );
}
