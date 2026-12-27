"use client";

import { useEffect, useRef } from "react";

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

const EFFECTS = {
  rise: [
    { opacity: 0, transform: "translateY(28px)" },
    { opacity: 1, transform: "none" },
  ],
  sew: [{ clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0 -4px 0)" }],
};

/** Isi tampil normal tanpa JavaScript. Yang masih di bawah layar dianimasikan saat digulir ke situ. */
export function Reveal({
  children,
  effect = "rise",
  delay = 0,
  className,
}: {
  children?: React.ReactNode;
  effect?: keyof typeof EFFECTS;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (effect === "rise" && el.getBoundingClientRect().top < innerHeight) return;
    const animation = el.animate(EFFECTS[effect], {
      duration: effect === "sew" ? 1400 : 800,
      delay,
      easing: EASE,
      fill: "backwards",
    });
    animation.pause();
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      animation.play();
      seen.disconnect();
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      animation.cancel();
    };
  }, [effect, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Garis pemisah berbentuk jahitan jelujur. */
export const StitchLine = () => <Reveal effect="sew" className="stitch-line" />;
