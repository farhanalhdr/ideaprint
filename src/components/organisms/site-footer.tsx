import { NavLink } from "@/components/atoms/nav-link";
import type { Messages } from "@/messages/en";

type SiteFooterProps = Messages["footer"] & { unavailable: string };

export function SiteFooter({ navLabel, privacyNote, links, unavailable }: SiteFooterProps) {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-10">
      <p className="text-muted">{privacyNote}</p>
      <nav aria-label={navLabel}>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 font-semibold">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink {...link} unavailableLabel={unavailable} />
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
