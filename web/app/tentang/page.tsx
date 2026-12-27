import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Tentang sashiko" };

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-12">
      <div className="relative aspect-4/5 bg-photo md:w-1/2">
        <Image src="/produk/ripple-trench/4.jpg" alt="Detail jaket dengan tambalan kain" fill loading="eager" className="object-cover" />
      </div>
      <div className="flex max-w-[60ch] flex-col gap-5 text-[17px] md:w-1/2">
        <h1 className="text-[28px] leading-tight font-medium lg:text-4xl">Sashiko artinya tusukan kecil</h1>
        <p>Petani Jepang memakai teknik ini untuk mengubah kain sisa jadi pakaian yang hangat dan kuat.</p>
        <p>
          Pola geometrisnya bukan cuma hiasan. Dulu pola itu dijahit sebagai jimat supaya pemakainya terlindung dari
          bahaya.
        </p>
        <p>Dalam sashiko tradisional, jarak jahitannya diatur supaya benang tidak saling bersilangan di sudut pola.</p>
      </div>
    </div>
  );
}
