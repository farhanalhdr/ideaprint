"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/atoms/logo";
import { NavLink } from "@/components/atoms/nav-link";
import { MobileMenu } from "@/components/molecules/mobile-menu";
import { useActiveSection } from "@/hooks/use-active-section";
import type { Messages } from "@/messages/en";

type ScrolledNavbarProps = Messages["header"] & { siteName: string; unavailable: string };

export function ScrolledNavbar({
  siteName,
  scrolledNavLabel,
  links,
  signIn,
  action,
  menu,
  unavailable,
}: ScrolledNavbarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const pageTop = useRef<HTMLDivElement>(null);
  const activeHref = useActiveSection(links);

  useEffect(() => {
    if (!pageTop.current) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(!entry.isIntersecting));
    observer.observe(pageTop.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={pageTop} aria-hidden="true" className="pointer-events-none absolute top-0 h-24 w-px" />
      <div
        inert={!isVisible}
        className={`focus-on-dark fixed inset-x-0 top-0 z-50 mx-auto h-20 rounded-b-3xl bg-deep text-white transition-[translate] ease-soft motion-reduce:transition-none lg:h-23.5 lg:w-[min(70rem,100%-2rem)] lg:rounded-b-[1.875rem] ${
          isVisible ? "duration-420" : "-translate-y-full duration-160"
        }`}
      >
        <nav
          aria-label={scrolledNavLabel}
          className="flex h-17 items-center gap-2 px-3.5 text-20 whitespace-nowrap min-[24.375rem]:px-5 lg:h-20.5 lg:gap-7 lg:pr-8 lg:pl-9"
        >
          <Logo name={siteName} className="mr-auto" />
          <ul className="mr-auto hidden gap-1 lg:flex">
            {links.map((link) => {
              const isCurrent = link.href !== undefined && link.href === activeHref;
              return (
                <li key={link.label}>
                  <NavLink
                    {...link}
                    isCurrent={isCurrent}
                    unavailableLabel={unavailable}
                    className={`flex h-11.5 items-center rounded-full px-3.5 transition-colors duration-160 ${
                      isCurrent ? "bg-surface font-bold" : "font-semibold text-line [&[href]]:hover:text-white"
                    }`}
                  />
                </li>
              );
            })}
          </ul>
          <NavLink label={signIn} unavailableLabel={unavailable} className="hidden font-semibold lg:block" />
          <a
            href="#idea"
            className="pressable inline-flex h-11 items-center rounded-full bg-accent px-3 text-16 font-bold text-ink min-[24.375rem]:px-3.5 lg:h-12.5 lg:bg-white lg:px-6.5 lg:text-20"
          >
            {action}
          </a>
          <MobileMenu
            {...menu}
            siteName={siteName}
            signIn={signIn}
            action={action}
            unavailable={unavailable}
            className="px-4 min-[24.375rem]:px-5.5 lg:hidden"
          />
        </nav>
        <div
          aria-hidden="true"
          className="absolute inset-x-6 bottom-2 h-1.25 overflow-hidden rounded-full bg-surface-line lg:inset-x-8 lg:h-1.5"
        >
          <div className="read-progress h-full bg-accent" />
        </div>
      </div>
    </>
  );
}
