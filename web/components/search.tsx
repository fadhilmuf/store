"use client";

import { useState } from "react";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { ProductGrid } from "./product-card";

export function Search() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = PRODUCTS.filter((p) => {
    const text =
      `${p.name} ${p.color?.name ?? ""} ${CATEGORIES.find((c) => c.slug === p.category)?.label}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });

  return (
    <>
      <h1 className="mb-6 text-[28px] leading-tight font-medium lg:text-4xl">
        <label htmlFor="cari">Cari produk</label>
      </h1>
      <input
        id="cari"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Misalnya haori"
        className="mb-10 h-13 w-full max-w-md border-b border-ink text-lg placeholder:text-soft"
      />
      {found.length ? <ProductGrid products={found} /> : <p role="status">Tidak ada produk yang cocok.</p>}
    </>
  );
}
