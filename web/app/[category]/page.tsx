import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { CATEGORIES, inCategory } from "@/lib/products";

type Props = { params: Promise<{ category: string }> };

const find = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map(({ slug }) => ({ category: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).category)?.label };
}

export default async function CategoryPage({ params }: Props) {
  const category = find((await params).category);
  if (!category) notFound();

  return (
    <>
      <h1 className="mb-6 text-[28px] leading-tight font-medium lg:text-4xl">{category.label}</h1>
      <ProductGrid products={inCategory(category.slug)} />
    </>
  );
}
