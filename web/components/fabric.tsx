"use client";

import { useEffect, useRef } from "react";
import { PATTERNS, type PatternId, stitches, weave } from "@/lib/sashiko";

const DURATION = 2600;

/** Kain yang dijahit saat terlihat di layar. Sentuh kainnya untuk menjahit ulang dari titik itu. */
export function Fabric({ pattern, className = "" }: { pattern: PatternId; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cloth = useRef<HTMLCanvasElement | null>(null);
  const name = PATTERNS.find((p) => p.id === pattern)?.name;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let started = false;

    function start(from?: { x: number; y: number }, instant = false) {
      if (!canvas || !ctx) return;
      cancelAnimationFrame(frame);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (!w || !h) return;
      if (cloth.current?.width !== w || cloth.current.height !== h) {
        cloth.current = document.createElement("canvas");
        cloth.current.width = w;
        cloth.current.height = h;
        cloth.current.getContext("2d")?.putImageData(weave(w, h, Math.max(2, Math.round(1.8 * dpr))), 0, 0);
      }
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.drawImage(cloth.current, 0, 0);

      const size = Math.min(110, Math.max(72, canvas.clientWidth / 5)) * dpr;
      const origin = from ? { x: from.x * dpr, y: from.y * dpr } : { x: 0, y: 0 };
      const all = stitches(pattern, w, h, size, 11 * dpr)
        .map((s) => ({ ...s, order: Math.hypot(s.x - origin.x, s.y - origin.y) }))
        .sort((a, b) => a.order - b.order);

      let done = 0;
      const sewUntil = (count: number) => {
        ctx.lineCap = "round";
        for (; done < count; done++) {
          const s = all[done];
          const dx = (Math.cos(s.angle) * s.length) / 2;
          const dy = (Math.sin(s.angle) * s.length) / 2;
          const stroke = (offset: number, color: string, width: number) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = width * dpr;
            ctx.beginPath();
            ctx.moveTo(s.x - dx, s.y - dy + offset * dpr);
            ctx.lineTo(s.x + dx, s.y + dy + offset * dpr);
            ctx.stroke();
          };
          stroke(1.2, "rgba(8, 12, 24, 0.55)", 2.4);
          stroke(0, "#e9e4d8", 2);
          stroke(-0.4, "rgba(255, 255, 255, 0.5)", 0.7);
        }
      };
      if (instant || still.matches) return sewUntil(all.length);
      let begin = 0;
      const tick = (now: number) => {
        begin ||= now;
        const t = Math.min(1, (now - begin) / DURATION);
        sewUntil(Math.floor(all.length * t * t * (3 - 2 * t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        started = true;
        seen.disconnect();
        start();
      },
      { threshold: 0.15 },
    );
    seen.observe(canvas);

    let width = canvas.clientWidth;
    const resized = new ResizeObserver(() => {
      if (canvas.clientWidth === width) return;
      width = canvas.clientWidth;
      if (started) start(undefined, true);
    });
    resized.observe(canvas);

    const touch = (e: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      start({ x: e.clientX - box.left, y: e.clientY - box.top });
    };
    canvas.addEventListener("click", touch);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      canvas.removeEventListener("click", touch);
    };
  }, [pattern]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`Kain indigo dengan jahitan pola ${name}`}
      className={`block w-full cursor-pointer bg-[#222f50] ${className}`}
    />
  );
}
