import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = { title: "Panduan ukuran" };

// Isi dalam cm. "" = belum diukur.
const SIZES = ["S", "M", "L", "XL", "XXL"].map((size) => ({ size, chest: "", length: "", sleeve: "" }));

export default function Page() {
  return (
    <InfoPage title="Panduan ukuran">
      <p className="mb-6">Ukuran dalam cm. Angkanya menyusul.</p>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-ink">
            {["Ukuran", "Dada", "Panjang", "Lengan"].map((h) => (
              <th key={h} scope="col" className="py-3 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SIZES.map((s) => (
            <tr key={s.size} className="border-b border-line">
              <th scope="row" className="py-3 font-normal">
                {s.size}
              </th>
              {[s.chest, s.length, s.sleeve].map((v, i) => (
                <td key={i} className="py-3">
                  {v || "–"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </InfoPage>
  );
}
