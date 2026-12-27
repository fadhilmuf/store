import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { Reveal, StitchLine } from "@/components/reveal";
import { ZoomPhoto } from "@/components/zoom-photo";
import { inCategory } from "@/lib/products";

export default function Home() {
  return (
    <div className="flex flex-col gap-18">
      <section className="flex flex-col gap-5">
        <div className="hero relative aspect-5/4 max-h-[720px] w-full overflow-hidden bg-photo">
          <Image
            src="/produk/kuro-haori/4.jpg"
            alt="Model duduk di kursi kayu memakai haori"
            fill
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
        <h1 className="title text-[28px] leading-tight font-medium lg:text-4xl">Pakaian dengan jahitan tangan.</h1>
      </section>
      <section aria-label="Kimono">
        <ProductGrid products={inCategory("kimonos")} />
      </section>
      <section className="flex flex-col gap-8">
        <StitchLine />
        <ZoomPhoto
          src="/kain/asanoha.jpg"
          alt="Jahitan pola asanoha di kain indigo"
          className="aspect-4/3 md:aspect-5/2"
        />
        <Reveal className="flex flex-col gap-x-12 gap-y-6 md:flex-row">
          <h2 className="text-2xl leading-snug font-medium md:w-1/3">Sashiko artinya tusukan kecil</h2>
          <div className="max-w-[60ch] text-[17px] md:w-2/3">
            <p>
              Teknik jahit ini dipakai petani Jepang untuk menyatukan kain sisa jadi pakaian yang hangat dan kuat.
              Polanya juga dijahit sebagai jimat pelindung pemakainya.
            </p>
            <Link href="/tentang/" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">
              Lihat pola lainnya
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
