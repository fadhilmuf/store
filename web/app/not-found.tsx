import Link from "next/link";
import { InfoPage } from "@/components/info-page";

export default function NotFound() {
  return (
    <InfoPage title="Halaman tidak ditemukan">
      <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">
        Ke halaman utama
      </Link>
    </InfoPage>
  );
}
