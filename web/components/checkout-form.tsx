"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clearCart, useCart } from "@/lib/cart";
import { findProduct, priceLabel, rupiah } from "@/lib/products";

// Pembayaran masih simulasi: data form tidak dikirim atau disimpan ke mana pun.
const METHODS = ["Transfer bank", "QRIS", "Bayar di tempat"];

const FIELDS = [
  { name: "name", label: "Nama penerima", type: "text", autoComplete: "name" },
  { name: "phone", label: "Nomor HP", type: "tel", autoComplete: "tel" },
  { name: "address", label: "Alamat lengkap", type: "text", autoComplete: "street-address" },
];

const heading = "text-[28px] leading-tight font-medium lg:text-4xl";

export function CheckoutForm() {
  const lines = useCart().flatMap((line) => {
    const product = findProduct(line.id);
    return product ? [{ ...line, product }] : [];
  });
  const total = lines.reduce((n, l) => n + (l.product.price ?? 0) * l.quantity, 0);
  const [paid, setPaid] = useState<{ method: string; total: number } | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!paid) return;
    window.scrollTo(0, 0);
    doneRef.current?.focus();
  }, [paid]);

  function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPaid({ method: String(new FormData(e.currentTarget).get("method")), total });
    clearCart();
  }

  if (paid) {
    return (
      <div className="max-w-[60ch] text-[17px]">
        <h1 ref={doneRef} tabIndex={-1} className={`${heading} mb-4 outline-none`}>
          Pembayaran contoh berhasil
        </h1>
        <p>
          {paid.method}, total {rupiah(paid.total)}. Ini cuma simulasi, jadi tidak ada uang yang ditarik dan tidak ada
          pesanan yang dibuat.
        </p>
        <Link href="/kimonos/" className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4">
          Lihat kimono
        </Link>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <>
        <h1 className={`${heading} mb-4`}>Checkout</h1>
        <p className="text-[17px]">Keranjang masih kosong.</p>
        <Link href="/kimonos/" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">
          Lihat kimono
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className={`${heading} mb-4`}>Checkout</h1>
      <p className="mb-8 bg-photo px-4 py-3">Mode contoh. Pembayaran belum aktif, jadi isi data asal saja.</p>
      <form onSubmit={pay} className="flex flex-col gap-10 md:flex-row md:gap-12">
        <div className="flex flex-col gap-10 md:w-3/5">
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-4 text-xl font-medium">Pengiriman</legend>
            {FIELDS.map((f) => (
              <div key={f.name}>
                <label htmlFor={f.name}>{f.label}</label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  required
                  className="mt-1 h-12 w-full border border-line px-3"
                />
              </div>
            ))}
          </fieldset>
          <fieldset>
            <legend className="mb-4 text-xl font-medium">Pembayaran</legend>
            <div className="border-t border-line">
              {METHODS.map((m, i) => (
                <label key={m} className="flex min-h-13 cursor-pointer items-center gap-3 border-b border-line">
                  <input type="radio" name="method" value={m} defaultChecked={i === 0} className="size-5 accent-ink" />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <section aria-labelledby="ringkasan" className="md:w-2/5">
          <h2 id="ringkasan" className="mb-4 text-xl font-medium">
            Pesanan
          </h2>
          <ul className="border-t border-line">
            {lines.map(({ product, size, quantity }) => (
              <li key={product.id + size} className="border-b border-line py-3">
                <p>{product.name}</p>
                <p className="flex flex-wrap justify-between gap-x-4 text-[15px] text-soft">
                  <span>
                    {size}, {quantity} buah
                  </span>
                  <span>{priceLabel(product, quantity)}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="flex justify-between py-5 text-xl">
            Total <strong>{rupiah(total)}</strong>
          </p>
          <button type="submit" className="min-h-13 w-full bg-ink px-6 text-white hover:bg-black">
            Bayar (contoh)
          </button>
        </section>
      </form>
    </>
  );
}
