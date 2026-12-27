"use client";

import Image from "next/image";
import { useState } from "react";

/** Foto yang membesar di titik yang disentuh. Sentuh lagi untuk kembali. */
export function ZoomPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  return (
    <button
      type="button"
      aria-pressed={zoomed}
      aria-label={`Perbesar foto: ${alt}`}
      onClick={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        // detail 0 = ditekan lewat keyboard, jadi tidak ada titik sentuh.
        if (!zoomed && e.detail) {
          setOrigin(
            `${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`,
          );
        }
        setZoomed(!zoomed);
      }}
      className={`relative block w-full overflow-hidden bg-photo ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        style={{ transformOrigin: origin }}
        className={`object-cover transition-transform duration-700 ease-out ${zoomed ? "scale-[2.2]" : ""}`}
      />
    </button>
  );
}
