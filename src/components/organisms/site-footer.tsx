import { NavLink } from "@/components/atoms/nav-link";
import type { Messages } from "@/messages/en";

type SiteFooterProps = Messages["footer"] & { unavailable: string };

export function SiteFooter({ navLabel, privacyNote, links, unavailable }: SiteFooterProps) {
  return (
    <footer className="bg-mist lg:bg-sky">
      <div className="narrow-width flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4.5 lg:page-width lg:pt-0 lg:pb-13">
        <p className="text-slate lg:text-ink">{privacyNote}</p>
        <nav aria-label={navLabel}>
          <ul className="flex gap-x-6 font-semibold lg:gap-x-10 lg:font-bold">
            {links.map((link) => (
              <li key={link.label}>
                <NavLink {...link} unavailableLabel={unavailable} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
