"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartLink() {
  const total = useCart().reduce((n, l) => n + l.quantity, 0);
  return (
    <Link href="/keranjang/" className="flex min-h-11 items-center underline-offset-4 hover:underline">
      Keranjang ({total})
    </Link>
  );
}
