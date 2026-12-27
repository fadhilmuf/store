"use client";

import Link from "next/link";
import { setQuantity, useCart } from "@/lib/cart";
import { findProduct, priceLabel, productHref, rupiah } from "@/lib/products";
import { Photo } from "./photo";
import { Quantity } from "./quantity";

export function CartView() {
  const lines = useCart().flatMap((line) => {
    const product = findProduct(line.id);
    return product ? [{ ...line, product }] : [];
  });

  if (!lines.length) {
    return (
      <>
        <p className="text-[17px]">Keranjang masih kosong.</p>
        <Link href="/kimonos/" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">
          Lihat kimono
        </Link>
      </>
    );
  }

  const total = lines.reduce((n, l) => n + (l.product.price ?? 0) * l.quantity, 0);
  const unpriced = lines.some((l) => l.product.price === null);

  return (
    <div className="max-w-3xl">
      <ul className="border-t border-line">
        {lines.map(({ product, size, quantity }) => (
          <li key={product.id + size} className="flex gap-5 border-b border-line py-6">
            <Link href={productHref(product)} aria-label={product.name} className="w-24 shrink-0 self-start sm:w-32">
              <Photo src={product.cover} alt="" className="aspect-4/5" />
            </Link>
            <div className="flex min-w-0 grow flex-col gap-1">
              <p>{product.name}</p>
              <p className="text-[15px] text-soft">{[product.color?.name, size].filter(Boolean).join(", ")}</p>
              <p className="font-bold">{priceLabel(product, quantity)}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-5">
                <Quantity
                  value={quantity}
                  onChange={(n) => setQuantity(product.id, size, n)}
                  label={`Jumlah ${product.name} ukuran ${size}`}
                />
                <button
                  type="button"
                  aria-label={`Hapus ${product.name} ukuran ${size}`}
                  onClick={() => setQuantity(product.id, size, 0)}
                  className="min-h-11 underline underline-offset-4"
                >
                  Hapus
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="flex justify-between py-6 text-xl">
        Total <strong>{rupiah(total)}</strong>
      </p>
      {unpriced && <p className="text-[15px] text-soft">Barang yang harganya menyusul belum dihitung di total.</p>}
      <Link
        href="/checkout/"
        className="mt-6 flex min-h-13 items-center justify-center bg-ink px-6 text-white hover:bg-black sm:ml-auto sm:w-64"
      >
        Checkout
      </Link>
    </div>
  );
}
