import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuyForm } from "@/components/buy-form";
import { Gallery } from "@/components/gallery";
import { findProduct, priceLabel, PRODUCTS } from "@/lib/products";

type Props = { params: Promise<{ category: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map(({ category, id }) => ({ category, id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findProduct((await params).id)?.name };
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).id);
  if (!product) notFound();

  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-12">
      <div className="md:w-3/5">
        <Gallery images={product.images} />
      </div>
      <div className="flex flex-col gap-6 md:sticky md:top-28 md:w-2/5 md:self-start">
        <div>
          <h1 className="text-[28px] leading-tight font-medium">{product.name}</h1>
          <p className="mt-2 text-2xl font-bold">{priceLabel(product)}</p>
        </div>
        {product.color && (
          <p className="flex items-center gap-3">
            <span aria-hidden className="size-6 rounded-full" style={{ background: product.color.hex }} />
            {product.color.name}
          </p>
        )}
        <BuyForm product={product} />
      </div>
    </div>
  );
}
