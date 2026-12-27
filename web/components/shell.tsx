import Image from "next/image";
import Link from "next/link";
import { CartLink } from "./cart-link";
import { PageTransition } from "./page-transition";
import { StitchLine } from "./reveal";
import { SideNav } from "./side-nav";

const INFO = [
  { href: "/panduan-ukuran/", label: "Panduan ukuran" },
  { href: "/pengiriman/", label: "Pengiriman" },
  { href: "/kontak/", label: "Kontak" },
];

const gutter = "mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-14";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col font-sans">
      <header className="sticky top-0 z-20 bg-white">
        <div className={`${gutter} flex items-center gap-6 py-3`}>
          <Link href="/" className="mr-auto">
            <Image
              src="/logo.png"
              alt="Sashiko, ke halaman utama"
              width={75}
              height={64}
              loading="eager"
              className="h-16 w-auto"
            />
          </Link>
          <Link href="/cari/" className="flex min-h-11 items-center link">
            Cari
          </Link>
          <CartLink />
        </div>
      </header>
      <div className={`${gutter} flex grow flex-col gap-8 pt-5 pb-18 lg:flex-row lg:gap-12 lg:pt-7`}>
        <SideNav />
        <main className="min-w-0 grow">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
      <footer>
        <StitchLine />
        <nav aria-label="Informasi" className={`${gutter} flex flex-wrap gap-x-7 pt-4 pb-6`}>
          {INFO.map(({ href, label }) => (
            <Link key={href} href={href} className="flex min-h-11 items-center link">
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
