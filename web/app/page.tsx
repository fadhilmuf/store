import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { inCategory } from "@/lib/products";

export default function Home() {
  return (
    <div className="flex flex-col gap-18">
      <section className="flex flex-col gap-5">
        <div className="relative aspect-5/4 max-h-[720px] w-full bg-photo">
          <Image
            src="/produk/kuro-haori/4.jpg"
            alt="Model duduk di kursi kayu memakai haori"
            fill
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        <h1 className="text-[28px] leading-tight font-medium lg:text-4xl">Pakaian dengan jahitan tangan.</h1>
      </section>
      <section aria-label="Kimono">
        <ProductGrid products={inCategory("kimonos")} />
      </section>
      <section className="flex flex-col gap-x-12 gap-y-6 border-t border-line pt-8 md:flex-row">
        <h2 className="text-2xl leading-snug font-medium md:w-1/3">Sashiko artinya tusukan kecil</h2>
        <div className="max-w-[60ch] text-[17px] md:w-2/3">
          <p>
            Teknik jahit ini dipakai petani Jepang untuk menyatukan kain sisa jadi pakaian yang hangat dan kuat. Polanya
            juga dijahit sebagai jimat pelindung pemakainya.
          </p>
          <Link href="/tentang/" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">
            Baca tentang sashiko
          </Link>
        </div>
      </section>
    </div>
  );
}
