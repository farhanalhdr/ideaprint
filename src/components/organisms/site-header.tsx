import { NavLink } from "@/components/atoms/nav-link";
import type { Messages } from "@/messages/en";

type SiteHeaderProps = Messages["header"] & { siteName: string; unavailable: string };

export function SiteHeader({ siteName, navLabel, links, signIn, unavailable }: SiteHeaderProps) {
  return (
    <header className="shell relative z-10 flex items-center justify-between pt-6 max-md:px-6 md:pt-7">
      <p className="font-display text-2xl font-semibold text-white md:text-3xl">{siteName}</p>
      <nav aria-label={navLabel} className="flex items-center gap-10 text-[1.0625rem] text-on-ink">
        <ul className="hidden gap-10 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink {...link} unavailableLabel={unavailable} />
            </li>
          ))}
        </ul>
        <NavLink
          label={signIn}
          unavailableLabel={unavailable}
          className="font-bold text-mint md:inline-flex md:h-12 md:items-center md:rounded-pill md:bg-mint md:px-12 md:font-semibold md:text-ink"
        />
      </nav>
    </header>
  );
}
