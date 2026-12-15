import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "./site";
import { CookieConsentProvider } from "./cookie-consent";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Бетонные лестницы на заказ от 3 000 BYN в Беларуси | Версаль",
    template: "%s | Версаль",
  },
  description:
    "Смотрите фото и цены 8 вариантов бетонных лестниц. От 3 000 BYN за монолит с материалами, доставкой и работой. Бесплатная визуализация по фото или плану.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_BY",
    siteName: site.name,
    title: "Бетонные лестницы под ваш дом — Версаль",
    description:
      "16+ лет опыта, 300+ изготовленных лестниц. От проекта до отделки по всей Беларуси.",
    url: "/",
    images: [
      {
        url: "/images/og-betonlestnica.jpg",
        width: 1200,
        height: 630,
        alt: "Бетонные лестницы на заказ — 16 лет опыта, более 300 работ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-betonlestnica.jpg"],
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#222724",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <CookieConsentProvider>{children}</CookieConsentProvider>
      </body>
    </html>
  );
}
