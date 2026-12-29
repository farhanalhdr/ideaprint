import { useEffect, useState } from "react";

export function useActiveSection(links: { href?: string }[]) {
  const [activeHref, setActiveHref] = useState<string>();

  useEffect(() => {
    const sections = links.flatMap(({ href }) => {
      const section = href ? document.querySelector<HTMLElement>(href) : null;
      return href && section ? [{ href, section }] : [];
    });

    const observer = new IntersectionObserver(
      () => {
        const middle = window.innerHeight / 2;
        setActiveHref(sections.findLast(({ section }) => section.getBoundingClientRect().top < middle)?.href);
      },
      { rootMargin: "0px 0px -50% 0px" },
    );
    sections.forEach(({ section }) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  return activeHref;
}
