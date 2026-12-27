"use client";

import { useState } from "react";
import { PATTERNS, type PatternId } from "@/lib/sashiko";
import { Fabric } from "./fabric";

export function About() {
  const [pattern, setPattern] = useState<PatternId>("asanoha");
  const active = PATTERNS.find((p) => p.id === pattern)!;

  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-12">
      <div className="md:sticky md:top-28 md:w-1/2 md:self-start">
        <Fabric pattern={pattern} className="aspect-4/5" />
        <div role="group" aria-label="Pilih pola jahitan" className="mt-4 flex gap-2">
          {PATTERNS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === pattern}
              onClick={() => setPattern(p.id)}
              className="min-h-12 grow border border-line px-3 transition-colors duration-300 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {p.name}
            </button>
          ))}
        </div>
        <p key={active.id} role="status" className="rise mt-3 min-h-13">
          {active.meaning}
        </p>
      </div>
      <div className="flex max-w-[60ch] flex-col gap-5 text-[17px] md:w-1/2">
        <h1 className="text-[28px] leading-tight font-medium lg:text-4xl">Sashiko artinya tusukan kecil</h1>
        <p>Petani Jepang memakai teknik ini untuk mengubah kain sisa jadi pakaian yang hangat dan kuat.</p>
        <p>
          Pola geometrisnya bukan cuma hiasan. Dulu pola itu dijahit sebagai jimat supaya pemakainya terlindung dari
          bahaya.
        </p>
        <p>Dalam sashiko tradisional, jarak jahitannya diatur supaya benang tidak saling bersilangan di sudut pola.</p>
        <p className="text-soft">Sentuh kainnya untuk menjahit ulang dari titik itu.</p>
      </div>
    </div>
  );
}
