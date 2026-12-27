import type { Metadata } from "next";
import { Search } from "@/components/search";

export const metadata: Metadata = { title: "Cari" };

export default function SearchPage() {
  return <Search />;
}
