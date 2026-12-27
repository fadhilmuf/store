"use client";

import { useState } from "react";
import { PATTERNS } from "@/lib/patterns";
import { Reveal } from "./reveal";
import { ZoomPhoto } from "./zoom-photo";

export function About() {
  const [active, setActive] = useState<(typeof PATTERNS)[number]>(PATTERNS[0]);

  return (
    <div className="flex flex-col gap-18">
      <div className="flex flex-col gap-8 md:flex-row md:gap-12">
        <div className="md:w-1/2">
          <div className="relative aspect-4/5 overflow-hidden bg-photo">
            {PATTERNS.map((p) => (
              <div
                key={p.id}
                inert={p !== active}
                className={`absolute inset-0 transition-opacity duration-700 ${p === active ? "" : "opacity-0"}`}
              >
                <ZoomPhoto src={p.photo} alt={`Jahitan pola ${p.name} di kain indigo`} className="h-full" />
              </div>
            ))}
          </div>
          <div role="group" aria-label="Pilih pola jahitan" className="mt-4 flex gap-2">
            {PATTERNS.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={p === active}
                onClick={() => setActive(p)}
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
          <p className="text-soft">Sentuh foto kainnya untuk melihat lebih dekat.</p>
        </div>
      </div>
      <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2">
        <Reveal>
          <ZoomPhoto src="/kain/tambalan.jpg" alt="Tambalan kain indigo dan kotak-kotak cokelat" className="aspect-4/5" />
          <p className="mt-3">Kain sisa ditumpuk, lalu disatukan dengan jahitan.</p>
        </Reveal>
        <Reveal>
          <ZoomPhoto src="/kain/jarum.jpg" alt="Jarum dan benang tebal di kain indigo" className="aspect-4/5" />
          <p className="mt-3">Benang katun tebal, dijahit satu tusukan demi satu tusukan.</p>
        </Reveal>
      </div>
    </div>
  );
}
