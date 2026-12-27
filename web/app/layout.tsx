import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { CartLink } from "@/components/cart-link";
import { SideNav } from "@/components/side-nav";
import "./globals.css";

const zen = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-zen" });

export const metadata: Metadata = {
  title: { default: "Sashiko", template: "%s | Sashiko" },
  description: "Kimono dan outerwear dengan jahitan sashiko.",
};

const INFO = [
  { href: "/panduan-ukuran/", label: "Panduan ukuran" },
  { href: "/pengiriman/", label: "Pengiriman" },
  { href: "/kontak/", label: "Kontak" },
];

const gutter = "mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-14";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={zen.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        <header className={`${gutter} flex items-center gap-6 pt-5 pb-3`}>
          <Link href="/" className="mr-auto">
            <Image src="/logo.png" alt="Sashiko, ke halaman utama" width={75} height={64} loading="eager" className="h-16 w-auto" />
          </Link>
          <Link href="/cari/" className="flex min-h-11 items-center underline-offset-4 hover:underline">
            Cari
          </Link>
          <CartLink />
        </header>
        <div className={`${gutter} flex grow flex-col gap-8 pt-5 pb-18 lg:flex-row lg:gap-12 lg:pt-7`}>
          <SideNav />
          <main className="min-w-0 grow">{children}</main>
        </div>
        <footer className="border-t border-line">
          <nav aria-label="Informasi" className={`${gutter} flex flex-wrap gap-x-7 pt-4 pb-6`}>
            {INFO.map(({ href, label }) => (
              <Link key={href} href={href} className="flex min-h-11 items-center underline-offset-4 hover:underline">
                {label}
              </Link>
            ))}
          </nav>
        </footer>
      </body>
    </html>
  );
}
