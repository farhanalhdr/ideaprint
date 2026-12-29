"use client";

import { useCallback, useState, type ReactNode } from "react";

type MotionGroupProps = { as?: "div" | "li"; className?: string; children: ReactNode };

export function MotionGroup({ as: Tag = "div", className, children }: MotionGroupProps) {
  const [isWaiting, setIsWaiting] = useState(true);

  const watch = useCallback((node: HTMLElement | null) => {
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setIsWaiting(false);
        observer.disconnect();
      },
      { rootMargin: "100000px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={watch} data-waiting={isWaiting ? "" : undefined} className={className}>
      {children}
    </Tag>
  );
}
