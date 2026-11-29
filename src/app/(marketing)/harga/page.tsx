import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SignificaNavbar } from "@/components/significa/SignificaNavbar";
import { SignificaFooter } from "@/components/significa/SignificaFooter";
import { buildConsultationWaUrl } from "@/components/grove/contact-utils";
import {
  OG_IMAGES,
  ORGANIZATION_ID,
  SITE_URL,
  buildBreadcrumbNode,
  buildSocialMetadata,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Daftar Harga Jasa Website, Aplikasi Bisnis & Automasi AI & Chatbot",
  description:
    "Daftar harga transparan di Abinest (abinest.id): Website Bisnis mulai Rp1,5 juta, Aplikasi Bisnis ERP/POS/SIAKAD mulai Rp4 juta tanpa biaya per staf, dan Automasi AI & Chatbot mulai Rp1,5 juta.",
  keywords: [
    "harga pembuatan website bisnis",
    "biaya pembuatan sistem erp custom",
    "harga aplikasi kasir pos beli putus",
    "biaya automasi ai dan chatbot bisnis",
    "biaya chatbot whatsapp resmi meta",
  ],
  alternates: { canonical: "/harga" },
  ...buildSocialMetadata({
    title: "Daftar Harga & Paket Layanan Abinest (abinest.id)",
    description:
      "3 paket utama transparan: Website mulai Rp1,5 jt, Aplikasi Bisnis Rp0/staf mulai Rp4 jt, dan Automasi AI & Chatbot mulai Rp1,5 jt.",
    path: "/harga",
    image: OG_IMAGES.harga,
  }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbNode([
      { name: "Beranda", path: "/" },
      { name: "Harga & Skema", path: "/harga" },
    ]),
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/harga#webpage`,
      url: `${SITE_URL}/harga`,
      name: "Daftar Harga Jasa Website, Aplikasi Bisnis & Automasi AI & Chatbot Abinest",
      inLanguage: "id-ID",
      about: { "@id": ORGANIZATION_ID },
    },
  ],
};

const PACKAGES = [
  {
    code: "01",
    name: "Website & Portal Bisnis",
    price: "Mulai Rp1,5 juta",
    timeline: "7–14 hari kerja",
    summary:
      "Profil usaha, landing page iklan, katalog produk, hingga portal instansi.",
    features: [
      "Desain modern & nyaman dibuka di HP",
      "Cepat diakses dan ramah pencarian Google",
      "Terhubung langsung ke tombol WhatsApp",
      "Domain & data 100% atas nama Anda",
    ],
    href: "/jasa-pembuatan-website-jakarta",
    cta: "Detail Website Bisnis",
  },
  {
    code: "02",
    name: "Aplikasi Bisnis (ERP, POS & SIAKAD)",
    price: "Mulai Rp4 juta",
    timeline: "2–6 minggu",
    summary:
      "Sistem kasir, stok gudang, atau portal sekolah yang mengikuti cara kerja tim Anda.",
    features: [
      "Tanpa biaya bulanan per staf, kasir, atau siswa",
      "Bisa mulai dari fitur terpenting lebih dulu",
      "Rekap & cetak laporan PDF/Excel otomatis",
      "Data 100% milik Anda (opsi source code di paket kustom)",
    ],
    href: "/jasa-pembuatan-sistem-erp",
    cta: "Detail Aplikasi Bisnis",
  },
  {
    code: "03",
    name: "Automasi AI & Chatbot",
    price: "Mulai Rp1,5 juta",
    timeline: "1–4 minggu",
    summary:
      "Asisten chat otomatis 24 jam di WhatsApp & website, hingga rekap faktur.",
    features: [
      "Balas chat & pesanan otomatis 24/7",
      "Tersambung langsung ke data stok & harga asli",
      "Admin bisa ambil alih chat kapan saja (1 klik)",
      "Tanpa biaya sewa aplikasi bulanan ke Abinest",
    ],
    href: "/jasa-automasi-whatsapp",
    cta: "Detail Automasi AI & Chatbot",
  },
];

export default function HargaPage() {
  const waHref = buildConsultationWaUrl(
    "Halo Tim Abinest, saya ingin meminta estimasi rincian biaya yang sesuai dengan kebutuhan proyek kami."
  );

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans selection:bg-[#111111] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SignificaNavbar />

      <main className="flex-1">
        {/* Clean, Scannable Hero */}
        <section className="bg-[#F2F1F3] pt-[112px] sm:pt-[132px] pb-12 sm:pb-14">
          <div className="clay-container">
            <div className="max-w-2xl space-y-4">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Daftar Harga · Abinest
              </p>
              <h1 className="text-[clamp(2rem,4vw+0.6rem,3.35rem)] font-semibold tracking-[-0.032em] leading-[1.08] text-[#111111]">
                Harga jelas sejak awal, tanpa biaya tersembunyi.
              </h1>
              <p className="text-[16.5px] sm:text-[18px] leading-[1.6] text-[#4B5563]">
                Pilih paket sesuai kebutuhan usaha atau proyek Anda. Pembayaran
                bertahap mengikuti progres, tersedia skema{" "}
                <strong className="font-semibold text-[#111111]">
                  Beli Putus
                </strong>{" "}
                maupun{" "}
                <strong className="font-semibold text-[#111111]">
                  Terima Beres
                </strong>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 3 Clean Core Pricing Cards */}
        <section className="py-14 sm:py-16 lg:py-20 bg-white">
          <div className="clay-container space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.code}
                  className="rounded-[22px] border border-[#E5E7EB] bg-white p-7 flex flex-col justify-between gap-7"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[12px] font-mono text-[#6B7280]">
                      <span>{pkg.code}</span>
                      <span>{pkg.timeline}</span>
                    </div>
                    <h2 className="text-[21px] font-semibold tracking-[-0.02em] leading-snug text-[#111111]">
                      {pkg.name}
                    </h2>
                    <div className="text-[28px] font-semibold tracking-[-0.03em] text-[#111111]">
                      {pkg.price}
                    </div>
                    <p className="text-[14.5px] leading-[1.6] text-[#4B5563]">
                      {pkg.summary}
                    </p>
                    <ul className="space-y-2.5 pt-3 border-t border-[#F1F2F4]">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] text-[#374151] leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={pkg.href} className="clay-pill-outline w-full">
                    <span>{pkg.cta}</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Concise Transparent Note + Direct Consultation CTA */}
            <div className="rounded-[20px] border border-[#E5E7EB] bg-[#FAF9FB] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1 max-w-2xl">
                <p className="text-[15px] font-semibold text-[#111111]">
                  Butuh hitungan biaya yang pas dengan kebutuhan Anda?
                </p>
                <p className="text-[14px] leading-[1.6] text-[#6B7280]">
                  Domain &amp; data bisnis 100% milik Anda, pembayaran bertahap
                  tanpa lunas di awal, dan opsi penyerahan source code tersedia
                  pada paket kustom sesuai kontrak.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-pill-btn"
                >
                  <span>Konsultasi via WhatsApp</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>
                <Link href="/karya" className="clay-pill-outline">
                  Lihat Portofolio
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SignificaFooter />
    </div>
  );
}
