import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Kontak" };

export default function Page() {
  return (
    <InfoPage title="Kontak">
      <p>Informasi kontak menyusul.</p>
    </InfoPage>
  );
}
