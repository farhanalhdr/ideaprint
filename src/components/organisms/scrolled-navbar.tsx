"use client";

import { useEffect, useRef, useState } from "react";
import { NavLink } from "@/components/atoms/nav-link";
import type { Messages } from "@/messages/en";

type ScrolledNavbarProps = Messages["header"] & { siteName: string; unavailable: string };

export function ScrolledNavbar({ siteName, scrolledNavLabel, links, signIn, action, unavailable }: ScrolledNavbarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const pageTop = useRef<HTMLDivElement>(null);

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
        className={`shell pointer-events-none fixed inset-x-0 top-3 z-50 transition ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:top-4 ${
          isVisible ? "duration-500" : "-translate-y-24 scale-x-95 opacity-0 duration-100"
        }`}
      >
        <div
          className={`flex h-16 items-center justify-between rounded-full border border-line bg-white pr-2 pl-5 md:h-18 md:pr-3 md:pl-8 ${
            isVisible ? "pointer-events-auto" : ""
          }`}
        >
          <p className="font-display text-xl font-semibold md:text-[1.625rem]">{siteName}</p>
          <nav
            aria-label={scrolledNavLabel}
            className="flex items-center gap-3.5 font-semibold whitespace-nowrap md:gap-5.5 md:text-[1.0625rem]"
          >
            <ul className="hidden gap-6 text-muted md:flex lg:mr-2.5 lg:gap-8">
              {links.map((link) => (
                <li key={link.label}>
                  <NavLink {...link} unavailableLabel={unavailable} />
                </li>
              ))}
            </ul>
            <NavLink label={signIn} unavailableLabel={unavailable} />
            <a
              href="#idea"
              className="inline-flex h-12 items-center rounded-pill bg-blue px-4 text-base font-bold text-white transition-colors hover:bg-blue-deep"
            >
              {action}
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}
