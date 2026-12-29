type NavLinkProps = {
  label: string;
  href?: string;
  unavailableLabel: string;
  className?: string;
};

export function NavLink({ label, href, unavailableLabel, className = "" }: NavLinkProps) {
  if (!href) {
    return (
      <a role="link" aria-disabled="true" title={unavailableLabel} className={`cursor-default ${className}`}>
        {label}
      </a>
    );
  }
  return (
    <a href={href} className={`underline-offset-4 hover:underline ${className}`}>
      {label}
    </a>
  );
}
