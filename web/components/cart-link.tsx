"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartLink() {
  const total = useCart().reduce((n, l) => n + l.quantity, 0);
  return (
    <Link data-cart href="/keranjang/" className="flex min-h-11 items-center link">
      <span key={total} className={total ? "bump" : ""}>
        Keranjang ({total})
      </span>
    </Link>
  );
}
