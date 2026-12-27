"use client";

import { useRef, useState } from "react";
import type { Product } from "@/lib/products";
import { Photo } from "./photo";

/** HP: geser ke samping. Layar lebar: grid. Ketuk foto untuk melihat penuh. */
export function Gallery({ images }: { images: Product["images"] }) {
  const strip = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(0);

  // Foto pertama selebar grid. Kalau sisanya ganjil, foto terakhir juga selebar grid.
  const lonely = images.length % 2 === 0 ? images.length - 1 : -1;

  if (!images.length) {
    return (
      <div data-main-photo>
        <Photo alt="" className="aspect-4/5" />
      </div>
    );
  }

  const step = (n: number) => setOpen((i) => (i + n + images.length) % images.length);

  return (
    <div>
      <div
        ref={strip}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="strip flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-2 md:gap-2 md:overflow-visible"
      >
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            data-main-photo={i === 0 ? "" : undefined}
            aria-label={`Perbesar foto: ${img.alt}`}
            onClick={() => {
              setOpen(i);
              dialog.current?.showModal();
            }}
            className={`zoom w-full shrink-0 snap-center overflow-hidden md:shrink ${i === 0 || i === lonely ? "md:col-span-2" : ""}`}
          >
            <Photo
              src={img.src}
              alt={img.alt}
              eager={i === 0}
              className={i === lonely ? "aspect-4/5 md:aspect-5/4" : "aspect-4/5"}
            />
          </button>
        ))}
      </div>
      <div className={images.length > 1 ? "mt-2 flex justify-center md:hidden" : "hidden"}>
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Foto ${i + 1}`}
            aria-current={i === index}
            onClick={() => strip.current?.scrollTo({ left: i * strip.current.clientWidth, behavior: "smooth" })}
            className="group flex h-11 w-8 items-center justify-center"
          >
            <span className="h-0.5 w-3 bg-line transition-all duration-300 group-aria-[current=true]:w-6 group-aria-[current=true]:bg-ink" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Foto produk"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="lightbox m-auto max-h-none max-w-none bg-white"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ukuran mengikuti foto, bukan kotak tetap */}
        <img
          key={open}
          src={images[open].src}
          alt={images[open].alt}
          className="fade max-h-[calc(100dvh-104px)] max-w-[94vw] object-contain"
        />
        <div className="flex items-center justify-center gap-2 px-2">
          {images.length > 1 && (
            <button type="button" onClick={() => step(-1)} className="mr-auto min-h-13 px-4">
              Sebelumnya
            </button>
          )}
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-13 px-4 font-bold">
            Tutup
          </button>
          {images.length > 1 && (
            <button type="button" onClick={() => step(1)} className="ml-auto min-h-13 px-4">
              Berikutnya
            </button>
          )}
        </div>
      </dialog>
    </div>
  );
}
