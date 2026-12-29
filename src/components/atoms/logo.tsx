type LogoProps = { name: string; className?: string };

export function Logo({ name, className = "" }: LogoProps) {
  return (
    <p className={`flex items-center gap-2.5 font-display text-25 leading-[1.2] font-semibold text-white lg:text-31 ${className}`}>
      <span aria-hidden="true" className="hidden size-6.5 -rotate-8 rounded-[0.4375rem] bg-accent lg:block" />
      {name}
    </p>
  );
}
