import { Logo } from "@/components/atoms/logo";
import { NavLink } from "@/components/atoms/nav-link";
import { MobileMenu } from "@/components/molecules/mobile-menu";
import type { Messages } from "@/messages/en";

type SiteHeaderProps = Messages["header"] & { siteName: string; unavailable: string };

export function SiteHeader({ siteName, navLabel, links, signIn, action, menu, unavailable }: SiteHeaderProps) {
  return (
    <header className="focus-on-dark page-width flex h-17 items-center justify-between text-white lg:h-22">
      <Logo name={siteName} />
      <MobileMenu {...menu} siteName={siteName} signIn={signIn} action={action} unavailable={unavailable} className="px-6 lg:hidden" />
      <nav aria-label={navLabel} className="hidden grow items-center self-stretch text-20 whitespace-nowrap lg:flex">
        <ul className="ml-[clamp(1.5rem,22vw-12.5rem,9.875rem)] flex gap-2 self-end">
          {links.map((link) => (
            <li key={link.label}>
              <NavLink
                {...link}
                unavailableLabel={unavailable}
                className="-mb-3 flex h-16.5 rounded-t-[1.375rem] bg-surface px-5 pt-3.5 font-bold transition-[translate] duration-160 ease-out motion-safe:[&[href]]:hover:-translate-y-0.75 xl:px-8"
              />
            </li>
          ))}
        </ul>
        <NavLink label={signIn} unavailableLabel={unavailable} className="ml-auto font-semibold" />
        <a
          href="#idea"
          className="pressable ml-5 inline-flex h-13 items-center rounded-full bg-white px-5 font-bold text-ink xl:ml-6.5 xl:px-8"
        >
          {action}
        </a>
      </nav>
    </header>
  );
}
