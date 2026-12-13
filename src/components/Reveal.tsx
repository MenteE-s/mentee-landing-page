"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Progressive-enhancement reveal.
 *
 * The server renders children visible (good for LCP, no-JS and crawlers).
 * Only elements that start below the fold are hidden and faded in when they
 * scroll into view, so the hero is never blocked on hydration.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen: leave untouched, do not delay the largest paint.
    if (el.getBoundingClientRect().top < window.innerHeight - 80) return;

    el.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (delay) el.style.transitionDelay = `${delay}s`;
          el.dataset.reveal = "visible";
          observer.disconnect();
        }
      },
      { rootMargin: "-80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
