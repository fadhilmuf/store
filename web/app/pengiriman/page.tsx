import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Pengiriman" };

export default function Page() {
  return (
    <InfoPage title="Pengiriman">
      <p>Informasi pengiriman menyusul.</p>
    </InfoPage>
  );
}
