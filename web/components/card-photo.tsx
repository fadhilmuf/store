"use client";

import { useEffect, useRef } from "react";
import { Photo } from "./photo";

/**
 * Berganti ke foto saat dipakai: waktu disorot di laptop,
 * atau waktu kartunya sampai di tengah layar di HP dan tablet.
 */
export function CardPhoto({ cover, worn }: { cover?: string; worn?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !worn || matchMedia("(hover: hover)").matches) return;
    const seen = new IntersectionObserver(([e]) => el.toggleAttribute("data-worn", e.isIntersecting), {
      rootMargin: "-20% 0px -55% 0px",
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, [worn]);

  return (
    <span ref={ref} className="card-photo relative mb-3.5 block overflow-hidden">
      <Photo src={cover} alt="" className="aspect-4/5" />
      {worn && <Photo src={worn} alt="" className="worn" />}
    </span>
  );
}
