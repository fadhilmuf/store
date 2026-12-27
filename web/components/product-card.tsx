import Link from "next/link";
import { CardPhoto } from "./card-photo";
import { Reveal } from "./reveal";
import { type Product, priceLabel, productHref, sizeRange } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-12">
      {products.map((p, i) => (
        <li key={p.id}>
          <Reveal delay={(i % 2) * 120}>
            <Link href={productHref(p)} className="group flex flex-col gap-0.5">
              <CardPhoto cover={p.cover} worn={p.images.find((img) => img.src !== p.cover)?.src} />
              <span className="underline-offset-4 group-hover:underline">{p.name}</span>
              <span className="text-[15px] text-soft">{sizeRange(p)}</span>
              <span className="font-bold">{priceLabel(p)}</span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
