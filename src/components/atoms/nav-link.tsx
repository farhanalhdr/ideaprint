type NavLinkProps = {
  label: string;
  href?: string;
  unavailableLabel: string;
  isCurrent?: boolean;
  className?: string;
};

export function NavLink({ label, href, unavailableLabel, isCurrent = false, className = "" }: NavLinkProps) {
  if (!href) {
    return (
      <a role="link" aria-disabled="true" title={unavailableLabel} className={`cursor-default ${className}`}>
        {label}
      </a>
    );
  }
  return (
    <a href={href} aria-current={isCurrent ? "true" : undefined} className={className}>
      {label}
    </a>
  );
}
