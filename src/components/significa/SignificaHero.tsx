"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { SignificaQuoteModal } from "./SignificaQuoteModal";
import { ClayTechTicker } from "./ClayTechTicker";

const SLIDE_DURATION_MS = 3200;

const SHOWREEL_SLIDES = [
  {
    id: "looku",
    shortName: "Look.u AI",
    client: "Look.u AI",
    heroPhrase: "website modern",
    image: "/images/portfolio/looku-ai-hd.webp",
    alt: "Antarmuka editorial fashion Look.u AI — rekomendasi Casual Campus Chiffon ramah iklim tropis",
    href: "/karya/looku-ai",
    bg: "#F3F3F1",
    fitClass: "object-cover object-center",
  },
  {
    id: "smartpos",
    shortName: "Abinest POS",
    client: "Toko Ritel POS (Abinest POS)",
    heroPhrase: "sistem operasional",
    image: "/images/portfolio/abinest-pos-hd.webp",
    alt: "Antarmuka Abinest POS dengan modul Terminal Kasir, Manajemen Inventaris, BI Dashboard, pindai barcode F2, Cash, Kartu EDC, QRIS, dan cetak struk",
    href: "/karya/smartpos-aneka-rasa",
    bg: "#E9EEF6",
    fitClass: "object-cover object-center",
  },
  {
    id: "flownest",
    shortName: "FlowNest AI",
    client: "FlowNest — Automasi ERP & AI",
    heroPhrase: "otomasi bisnis",
    image: "/images/portfolio/flownest-automation-hd.webp",
    alt: "Kanvas Abinest Automation Platform (FlowNest) menampilkan orkestrasi multi-cabang ERP & gudang, AI Parser Surat Jalan, Faktur PDF, dan WhatsApp Cloud API",
    href: "/karya/wa-automation-workflow",
    bg: "#F4F6F8",
    fitClass: "object-cover object-center",
  },
  {
    id: "central",
    shortName: "Central Web",
    client: "Central Scaffolding B2B",
    heroPhrase: "portal korporat",
    image: "/images/portfolio/central-scaffolding-hd.webp",
    alt: "Website B2B Central Scaffolding Indonesia — sewa dan jual scaffolding standar SNI, katalog produk, dan area layanan Jabodetabek",
    href: "/karya/central-scaffolding",
    bg: "#1F2630",
    fitClass: "object-cover object-center",
  },
  {
    id: "heavytrack",
    shortName: "HeavyTrack WMS",
    client: "HeavyTrack WMS",
    heroPhrase: "sistem gudang",
    image: "/images/portfolio/heavytrack-wms.webp",
    alt: "Antarmuka dashboard HeavyTrack WMS — Katalog Produk Aktif, Peringatan Stok Menipis, Surat Jalan, Penerimaan Barang, Tren Keluar Masuk Barang, dan Piutang",
    href: "/karya/heavytrack-wms",
    bg: "#F8FAFC",
    fitClass: "object-contain object-center",
  },
];

const CAPABILITIES = [
  {
    id: "websites",
    title: "Website & Portal Bisnis",
    desc: "Situs perusahaan ringan, katalog produk interaktif, portal berita, dan Local SEO dengan kendali penuh domain atas nama bisnis Anda.",
    meta: "Mulai Rp1,5 juta · 7–14 hari",
    href: "/jasa-pembuatan-website-jakarta",
  },
  {
    id: "erp",
    title: "Sistem ERP, WMS & POS",
    desc: "Sistem gudang offline/cloud, kasir barcode termal, manajemen kos & properti, HRIS, serta CRM B2B tanpa biaya per staf.",
    meta: "Mulai Rp4 juta · Rp0/staf",
    href: "/jasa-pembuatan-sistem-erp",
  },
  {
    id: "education",
    title: "SIAKAD & Portal Sekolah",
    desc: "Portal yayasan multi-unit, alur pendaftaran PPDB online, absensi, rekap nilai, dan cetak laporan PDF/Excel otomatis.",
    meta: "Mulai Rp4 juta · Tanpa biaya per siswa",
    href: "/jasa-pembuatan-sistem-erp",
  },
  {
    id: "ai-wa",
    title: "Automasi AI & Chatbot",
    desc: "Chatbot AI 24/7 untuk WhatsApp resmi & website, hitung ongkir otomatis, dan pembacaan dokumen faktur OCR.",
    meta: "Mulai Rp1,5 juta · Multi-Kanal & Jalur Resmi",
    href: "/jasa-automasi-whatsapp",
  },
  {
    id: "ml",
    title: "Machine Learning & Data",
    desc: "Pencarian pintar berbasis data katalog nyata, simulasi harga sewa & kompensasi, pemetaan retensi, hingga segmentasi pelanggan.",
    meta: "Berbasis data bisnis Anda · Tanpa halusinasi",
    href: "/jasa-automasi-whatsapp",
  },
];

export function SignificaHero() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openCap, setOpenCap] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isPlaybackPaused = paused || quoteOpen;
  const activeSlide = SHOWREEL_SLIDES[slideIdx] ?? SHOWREEL_SLIDES[0];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0) {
      setSlideIdx((i) => (i + 1) % SHOWREEL_SLIDES.length);
    } else {
      setSlideIdx((i) => (i === 0 ? SHOWREEL_SLIDES.length - 1 : i - 1));
    }
  };

  return (
    <>
      <section id="beranda" className="bg-white">
        {/* 1. Architectural Paper Hero Canvas (#F2F1F3 + subtle drafting grid & studio spotlight) */}
        <div className="relative overflow-hidden bg-[#F2F1F3] pt-[78px] sm:pt-[112px] lg:pt-[124px] pb-6 sm:pb-12 lg:pb-14">
          {/* Pure CSS Architectural Paper layers — fade cleanly into #F2F1F3 with zero seam */}
          <div
            aria-hidden="true"
            className="clay-hero-atmosphere pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="clay-hero-grid pointer-events-none absolute inset-0"
          />

          {/* Sculptural Clay architectural form — hidden on small mobile to keep top framing ultra-clean */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 520"
            fill="none"
            className="hidden sm:block pointer-events-none select-none absolute sm:w-[310px] sm:-top-3 sm:-right-6 lg:-top-12 lg:right-[2.5%] lg:w-[380px] xl:w-[430px] h-auto opacity-90 lg:opacity-100"
          >
            <defs>
              <linearGradient
                id="clayHemisphere"
                x1="15%"
                y1="10%"
                x2="85%"
                y2="90%"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="64%" stopColor="#F4F4F6" />
                <stop offset="100%" stopColor="#D9DCE3" />
              </linearGradient>
              <linearGradient id="clayRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E4E6EC" />
                <stop offset="100%" stopColor="#CFD2DA" />
              </linearGradient>
              <radialGradient id="clayOrbViolet" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#D8B4FE" />
                <stop offset="55%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#4C1D95" />
              </radialGradient>
              <radialGradient id="clayOrbCoral" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FDBA74" />
                <stop offset="60%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#9A3412" />
              </radialGradient>
              <filter
                id="claySoftShadow"
                x="-15%"
                y="-15%"
                width="130%"
                height="130%"
              >
                <feDropShadow
                  dx="-12"
                  dy="24"
                  stdDeviation="24"
                  floodColor="#141519"
                  floodOpacity="0.085"
                />
              </filter>
            </defs>

            <g filter="url(#claySoftShadow)">
              <path
                d="M 468 48 C 306 54 198 182 222 332 C 232 394 268 446 318 474 L 468 48 Z"
                fill="url(#clayHemisphere)"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1"
              />
              <path
                d="M 468 48 L 318 474 L 344 468 L 494 42 Z"
                fill="url(#clayRim)"
                opacity="0.78"
              />
            </g>

            <g className="clay-orb-float-a">
              <circle cx="186" cy="186" r="16" fill="url(#clayOrbViolet)" />
            </g>
            <g className="clay-orb-float-b">
              <circle cx="562" cy="322" r="11" fill="url(#clayOrbCoral)" />
            </g>
          </svg>

          <div className="clay-container relative z-10 space-y-4 sm:space-y-6">
            {/* Mobile: crisp editorial audience eyebrow badge above headline */}
            <div
              className="sm:hidden inline-flex items-center px-3 py-1 rounded-full bg-white/85 border border-black/[0.08] shadow-[0_2px_8px_-4px_rgba(17,19,24,0.08)] text-[11.5px] text-[#6B7280] whitespace-nowrap"
              aria-label="Terbuka untuk perusahaan, UMKM, dan pribadi"
            >
              <span>
                Untuk{" "}
                <strong className="font-semibold text-[#111111]">
                  Perusahaan
                </strong>
                {" · "}
                <strong className="font-semibold text-[#111111]">UMKM</strong>
                {" · "}
                <strong className="font-semibold text-[#111111]">
                  Pribadi
                </strong>
              </span>
            </div>

            <h1 className="font-semibold text-[#111111] tracking-[-0.03em] leading-[1.17] lg:leading-[1.11] text-[clamp(1.38rem,3.6vw+0.42rem,3.65rem)] max-w-[1160px]">
              <span className="text-[#71717A] font-medium">Kami merancang</span>{" "}
              <br className="sm:hidden" />
              <span className="inline-flex overflow-hidden align-bottom py-[0.04em] -my-[0.04em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeSlide.id}
                    initial={{ y: "65%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-65%", opacity: 0 }}
                    transition={{
                      duration: 0.24,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-[#111111] font-semibold whitespace-nowrap"
                  >
                    {activeSlide.heroPhrase}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              <span className="text-[#71717A] font-medium">untuk</span>{" "}
              <span className="text-[#111111] font-semibold">
                bisnis &amp; proyek&nbsp;Anda.
              </span>
            </h1>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-y-3.5 lg:gap-y-4 gap-x-8 pt-0.5 sm:pt-1">
              <div className="grid grid-cols-2 gap-2.5 w-full sm:w-auto sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="clay-pill-btn w-full sm:w-auto !h-[44px] sm:!h-[48px] !px-2.5 sm:!px-6 !text-[12.5px] min-[390px]:!text-[13px] sm:!text-[14.5px] shadow-[0_14px_30px_-14px_rgba(17,19,24,0.45)] gap-1.5 sm:gap-2 whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] shrink-0"
                  />
                  <span>Konsultasi Gratis</span>
                  <ArrowRight className="hidden min-[380px]:block w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>

                <a
                  href="#karya"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-[44px] sm:h-[48px] px-2.5 sm:px-5 rounded-full bg-white/95 hover:bg-white border border-[#D4D6DC] hover:border-[#111111] text-[12.5px] min-[390px]:text-[13px] sm:text-[14.5px] font-medium text-[#111111] shadow-[0_4px_14px_-10px_rgba(17,19,24,0.18)] transition-all whitespace-nowrap"
                >
                  <span>Lihat Portofolio</span>
                  <span aria-hidden="true" className="text-[#6B7280]">
                    ↓
                  </span>
                </a>
              </div>

              {/* Tablet & Desktop: crisp frosted studio pills */}
              <div
                className="hidden sm:flex flex-wrap items-center gap-2 text-[13px]"
                aria-label="Terbuka untuk perusahaan, UMKM, dan pribadi"
              >
                <span className="text-[#6B7280] mr-0.5">Terbuka untuk</span>
                {["Perusahaan", "UMKM", "Pribadi"].map((target) => (
                  <span
                    key={target}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 border border-black/[0.08] text-[#111111] font-medium shadow-[0_1px_2px_rgba(17,19,24,0.03)]"
                  >
                    {target}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. True Full-Bleed 2K HD Hero Showreel (Zero fake browser chrome, zero double compression) */}
        <div
          style={{
            background:
              "linear-gradient(180deg, #F2F1F3 0%, #F2F1F3 48%, #FFFFFF 48%, #FFFFFF 100%)",
          }}
        >
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-[clamp(1.5rem,5vw,4.75rem)]">
            <div
              style={{ backgroundColor: activeSlide.bg }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setPaused(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setPaused(false);
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full aspect-[16/9] lg:max-h-[710px] overflow-hidden border border-[#E5E7EB]/90 shadow-[0_24px_60px_-30px_rgba(17,19,24,0.16)] transition-colors duration-300"
            >
              <Link
                href={activeSlide.href}
                aria-label={`Lihat studi kasus ${activeSlide.client}`}
                className="block absolute inset-0"
              >
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    style={{ backgroundColor: activeSlide.bg }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeSlide.image}
                      alt={activeSlide.alt}
                      fill
                      priority
                      unoptimized
                      className={activeSlide.fitClass}
                    />
                  </motion.div>
                </AnimatePresence>
              </Link>
            </div>

            {/* 3. Creative Minimalist Animated Story-Style Progress Strip (Zero "03 / 05" & zero clunky arrows!) */}
            <div className="pt-4 sm:pt-5">
              <div
                className="grid grid-cols-5 gap-2 sm:gap-4"
                role="tablist"
                aria-label="Pilih sorotan proyek"
              >
                {SHOWREEL_SLIDES.map((s, idx) => {
                  const isActive = idx === slideIdx;
                  const isPassed = idx < slideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Tampilkan ${s.client}`}
                      onClick={() => setSlideIdx(idx)}
                      className="group text-left py-1.5 cursor-pointer focus:outline-none"
                    >
                      <div className="relative h-[2px] w-full bg-[#E5E7EB] overflow-hidden">
                        {isPassed && (
                          <span className="absolute inset-0 bg-[#111111]/30" />
                        )}
                        {isActive && (
                          <span
                            key={s.id}
                            onAnimationEnd={() =>
                              setSlideIdx(
                                (prev) => (prev + 1) % SHOWREEL_SLIDES.length,
                              )
                            }
                            style={{
                              animationDuration: `${SLIDE_DURATION_MS}ms`,
                              animationPlayState: isPlaybackPaused
                                ? "paused"
                                : "running",
                            }}
                            className="clay-hero-progress-bar absolute inset-0 bg-[#111111]"
                          />
                        )}
                      </div>

                      {/* Desktop clean 2-word label directly below each progress track */}
                      <span
                        className={`hidden sm:block mt-2.5 text-[13.5px] transition-colors truncate ${
                          isActive
                            ? "font-semibold text-[#111111]"
                            : "font-medium text-[#9CA3AF] group-hover:text-[#111111]"
                        }`}
                      >
                        {s.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile ultra-clean single-line active link row (never wraps or collides with WA FAB) */}
              <div className="sm:hidden flex items-center pt-1.5 pr-14">
                <Link
                  href={activeSlide.href}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111111] min-w-0"
                >
                  <span className="truncate">{activeSlide.client}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Clay Signature Capabilities Split Band */}
        <div className="bg-white py-16 sm:py-20 lg:py-28">
          <div className="clay-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-[21px] sm:text-[26px] lg:text-[28px] font-normal leading-[1.38] tracking-[-0.02em] text-[#111111] max-w-[500px]">
                Tampilan bersih, sistem tangguh, dan alur kerja otomatis—dirancang
                mengikuti cara kerja bisnis maupun proyek Anda.
              </p>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 space-y-2">
              {CAPABILITIES.map((cap) => {
                const isOpen = openCap === cap.id;
                return (
                  <div key={cap.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenCap(isOpen ? null : cap.id)}
                      className="w-full py-2 flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <span className="text-[21px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#111111] group-hover:opacity-65 transition-opacity">
                        {cap.title}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#8C8E94] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#111111]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-1 pb-5 space-y-3">
                            <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                              {cap.desc}
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
                              <span className="text-[#8C8E94]">{cap.meta}</span>
                              <Link
                                href={cap.href}
                                className="clay-arrow-link !text-[14px]"
                              >
                                <span>Detail layanan</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#6B7280]" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5. Fast-Moving Tech Stack Marquee Ticker */}
        <ClayTechTicker />
      </section>

      <SignificaQuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />
    </>
  );
}
