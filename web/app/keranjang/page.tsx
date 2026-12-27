import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = { title: "Keranjang" };

export default function CartPage() {
  return (
    <>
      <h1 className="mb-6 text-[28px] leading-tight font-medium lg:text-4xl">Keranjang</h1>
      <CartView />
    </>
  );
}
