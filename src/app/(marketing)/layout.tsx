import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OG_IMAGES, SITE_URL, buildSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abinest | Jasa Website Modern, Aplikasi Bisnis ERP/POS/SIAKAD & Automasi AI & Chatbot",
    template: "%s | Abinest",
  },
  description:
    "Studio produk digital & software house Indonesia (abinest.id): jasa pembuatan website bisnis cepat, aplikasi ERP, WMS gudang, SIAKAD, kasir POS kustom, dan automasi AI & chatbot siap pakai tanpa biaya sewa per staf.",
  keywords: [
    "Abinest",
    "Abinest Digital Systems",
    "abinest.id",
    "Software House Indonesia",
    "Jasa Pembuatan Website Bisnis Cepat",
    "Jasa Pembuatan Sistem ERP Custom Indonesia",
    "Aplikasi Kasir POS & SIAKAD Beli Putus",
    "Jasa Automasi AI & Chatbot Bisnis",
    "Jasa Chatbot WhatsApp Resmi Meta",
    "OCR Pembaca Faktur Otomatis",
  ],
  authors: [{ name: "Abimanyu Setiadjie", url: `${SITE_URL}/tentang` }],
  creator: "Abinest Digital Systems",
  publisher: "Abinest Digital Systems",
  ...buildSocialMetadata({
    title: "Abinest | Jasa Website Modern, Aplikasi Bisnis ERP/POS/SIAKAD & Automasi AI & Chatbot",
    description:
      "Tampilan bersih, sistem tangguh, dan alur kerja otomatis—website bisnis, ERP/POS/SIAKAD kustom, hingga automasi AI & chatbot siap pakai tanpa biaya sewa per staf.",
    path: "/",
    image: OG_IMAGES.home,
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function MarketingLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-[#111111] selection:text-white">
      {children}
    </div>
  );
}
