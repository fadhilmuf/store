import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import { Shell } from "@/components/shell";
import "./globals.css";

const zen = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-zen" });

export const metadata: Metadata = {
  title: { default: "Sashiko", template: "%s | Sashiko" },
  description: "Kimono dan outerwear dengan jahitan sashiko.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={zen.variable}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
