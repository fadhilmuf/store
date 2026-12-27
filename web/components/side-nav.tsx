"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/lib/products";

const MENU = [
  ...CATEGORIES.map(({ slug, label }) => ({ href: `/${slug}/`, label })),
  { href: "/tentang/", label: "Tentang sashiko" },
];

export function SideNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="Menu utama"
      className="grid grid-cols-2 content-start lg:sticky lg:top-28 lg:w-44 lg:shrink-0 lg:grid-cols-1 lg:self-start"
    >
      {MENU.map(({ href, label }) => {
        const active = path.startsWith(href.slice(0, -1));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center link justify-self-start ${active ? "font-bold" : ""}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
