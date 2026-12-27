"use client";

import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { flyToCart } from "@/lib/fly-to-cart";
import type { Product } from "@/lib/products";
import { Quantity } from "./quantity";

export function BuyForm({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<"idle" | "no-size" | "added">("idle");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!size) return setStatus("no-size");
    addToCart(product.id, size, quantity);
    setStatus("added");
    flyToCart();
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <fieldset>
        <legend className="mb-2">Ukuran</legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <label
              key={s}
              className="flex h-12 min-w-14 cursor-pointer items-center justify-center border border-line px-3 transition-colors duration-300 has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3"
            >
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                onChange={() => {
                  setSize(s);
                  setStatus("idle");
                }}
                className="sr-only"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <p className="mb-2">Jumlah</p>
        <Quantity value={quantity} onChange={setQuantity} label="Jumlah" />
      </div>
      <button type="submit" className="press min-h-13 bg-ink px-6 text-white hover:bg-black">
        Tambah ke keranjang
      </button>
      <p role="status" className="min-h-7">
        {status === "no-size" && "Pilih ukuran dulu."}
        {status === "added" && (
          <>
            Sudah masuk keranjang.{" "}
            <Link href="/keranjang/" className="underline underline-offset-4">
              Lihat keranjang
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
