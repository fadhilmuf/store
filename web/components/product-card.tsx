import Link from "next/link";
import { Photo } from "./photo";
import { type Product, priceLabel, productHref, sizeRange } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-12">
      {products.map((p) => (
        <li key={p.id}>
          <Link href={productHref(p)} className="group flex flex-col gap-0.5">
            <Photo src={p.cover} alt="" className="mb-3.5 aspect-4/5" />
            <span className="underline-offset-4 group-hover:underline">{p.name}</span>
            <span className="text-[15px] text-soft">{sizeRange(p)}</span>
            <span className="font-bold">{priceLabel(p)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
