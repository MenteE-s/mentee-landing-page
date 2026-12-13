"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      const progress = total > 0 ? (scrolled / total) * 100 : 0;
      // Write straight to the DOM: no React re-render on every scroll tick.
      if (barRef.current) barRef.current.style.width = `${progress}%`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 z-[60] h-[2px] w-0 bg-neutral-900 transition-[width] duration-75"
      aria-hidden="true"
    />
  );
}
