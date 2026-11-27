import { Bricolage_Grotesque, IBM_Plex_Sans_KR } from "next/font/google";
import type { Lang } from "@/lib/i18n";
import "@/app/portfolio.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--f-display",
  display: "swap",
});

// Korean glyphs come in many small unicode-range files, so skip preloading.
const body = IBM_Plex_Sans_KR({
  weight: ["400", "500", "600", "700"],
  variable: "--f-body",
  display: "swap",
  preload: false,
});

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
