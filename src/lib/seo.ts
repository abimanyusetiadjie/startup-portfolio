import type { CaseStudyItem } from "@/data/significa-work";
import type { InsightArticle } from "@/data/significa-insights";
import type { FaqItem } from "@/components/grove/faq-data";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://abinest.id"
).replace(/\/$/, "");

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface OgImageSpec {
  url: string;
  width: number;
  height: number;
  type: "image/jpeg";
  alt: string;
}

export const OG_IMAGES = {
  home: {
    url: "/images/og/og-home.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Abinest (abinest.id) — Studio Website Modern, Aplikasi Bisnis ERP/POS/SIAKAD & Automasi AI Indonesia",
  },
  harga: {
    url: "/images/og/og-harga.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Daftar Harga Transparan Abinest — Website mulai Rp1,5 jt, ERP/POS/SIAKAD mulai Rp4 jt (Rp0/staf), Automasi AI mulai Rp1,5 jt",
  },
  portofolio: {
    url: "/images/og/og-portofolio.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "17 Portofolio & Studi Kasus Nyata Abinest — Look.u AI, Central Scaffolding, Abinest POS, FlowNest AI",
  },
  demo: {
    url: "/images/og/og-demo.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Sandbox Demo Interaktif & Video Proyek Asli Abinest — ERP Gudang, SIAKAD CBT, Automasi AI & Chatbot",
  },
  website: {
    url: "/images/og/og-website.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Jasa Pembuatan Website Bisnis Cepat & Ramah SEO Google oleh Abinest (abinest.id) mulai Rp1,5 juta",
  },
  erpPos: {
    url: "/images/og/og-erp-pos.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Aplikasi Web Custom, Sistem ERP, WMS Gudang & Kasir POS Beli Putus Abinest — Mulai Rp4 juta, Rp0 per staf",
  },
  siakad: {
    url: "/images/og/og-siakad.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "SIAKAD Sekolah, Portal Yayasan Multi-Unit, PPDB & Ujian CBT Anti-Down Abinest — Rp0 per siswa selamanya",
  },
  aiChatbot: {
    url: "/images/og/og-ai-chatbot.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Jasa Automasi AI, Chatbot CS/Order 24 Jam (WhatsApp Resmi Meta & Web) & Pembaca Faktur OCR Abinest",
  },
} as const satisfies Record<string, OgImageSpec>;

export const DEFAULT_OG_IMAGE: OgImageSpec = OG_IMAGES.home;

const CASE_STUDY_OG_SLUGS = new Set([
  "wa-automation-workflow",
  "toko-amen-snack",
  "propsmart-saas",
  "heavytrack-wms",
  "looku-ai",
  "lacak-korupsi",
  "central-scaffolding",
  "ypi-al-fuad",
  "crew-ai-hris",
  "smartpos-aneka-rasa",
  "scalebase-crm",
  "kinetic-fitness",
  "logisync-fleet",
  "ai-cv-screening",
  "capstonenews-portal",
]);

export function getCaseStudyOgImage(project: CaseStudyItem): OgImageSpec {
  const cleanTitle = project.client.replace(/\.$/, "");
  if (CASE_STUDY_OG_SLUGS.has(project.slug)) {
    return {
      url: `/images/og/work/${project.slug}.jpg`,
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: `${cleanTitle} — Studi Kasus ${project.sector} oleh Abinest (abinest.id)`,
    };
  }
  if (project.slug === "siakad-sekolah") return OG_IMAGES.siakad;
  return OG_IMAGES.erpPos;
}

export function buildSocialMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: OgImageSpec;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
}) {
  const img = opts.image ?? DEFAULT_OG_IMAGE;
  const fullUrl = opts.path === "/" ? SITE_URL : `${SITE_URL}${opts.path}`;
  const fullImgUrl = img.url.startsWith("http")
    ? img.url
    : `${SITE_URL}${img.url}`;

  return {
    openGraph: {
      type: opts.type ?? "website",
      locale: "id_ID",
      url: fullUrl,
      siteName: "Abinest",
      title: opts.title,
      description: opts.description,
      ...(opts.type === "article"
        ? {
            ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
            ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
            ...(opts.authors ? { authors: opts.authors } : {}),
            ...(opts.tags ? { tags: opts.tags } : {}),
          }
        : {}),
      images: [
        {
          url: fullImgUrl,
          secureUrl: fullImgUrl,
          width: img.width,
          height: img.height,
          type: img.type,
          alt: img.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: opts.title,
      description: opts.description,
      images: [{ url: fullImgUrl, alt: img.alt }],
    },
  };
}

const EXTRA_SAME_AS = (process.env.NEXT_PUBLIC_SAME_AS ?? "")
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

export const BRAND_SAME_AS = Array.from(
  new Set([
    "https://github.com/abimanyusetiadjie",
    "https://www.instagram.com/setiadjie_abi",
    "https://www.tiktok.com/@abinest.id",
    ...EXTRA_SAME_AS,
  ])
);

export const BRAND_INFO = {
  name: "Abinest Digital Systems",
  shortName: "Abinest",
  alternateName: ["Abinest", "Abinest.id", "Abinest Studio", "Abinest Indonesia"],
  founderName: "Abimanyu Setiadjie",
  email: "abinest.id@gmail.com",
  telephone: "+62-813-9858-9745",
  whatsappDigits: "6281398589745",
  description:
    "Studio produk digital dan software house Indonesia (abinest.id) spesialis pembuatan website bisnis modern berkecepatan tinggi, aplikasi operasional kustom (ERP, WMS, Kasir POS, SIAKAD), serta automasi AI & chatbot (WhatsApp resmi & OCR faktur) yang cepat, tangguh, dan siap pakai tanpa biaya sewa per staf.",
  areaServed: ["Jakarta", "Surabaya", "Indonesia"],
};

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export function buildBreadcrumbNode(crumbs: BreadcrumbCrumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? SITE_URL : `${SITE_URL}${crumb.path}`,
    })),
  };
}

export function buildFaqNode(
  items: { question: string; answer: string }[],
  id?: string
) {
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: BRAND_INFO.name,
    alternateName: BRAND_INFO.alternateName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
    description: BRAND_INFO.description,
    founder: {
      "@type": "Person",
      name: BRAND_INFO.founderName,
      jobTitle: "Founder & Principal Systems Architect",
    },
    email: BRAND_INFO.email,
    telephone: BRAND_INFO.telephone,
    sameAs: BRAND_SAME_AS,
    areaServed: BRAND_INFO.areaServed.map((name) => ({
      "@type": name === "Indonesia" ? "Country" : "City",
      name,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: BRAND_INFO.telephone,
        email: BRAND_INFO.email,
        availableLanguage: ["Indonesian", "English"],
        areaServed: "ID",
      },
    ],
    knowsAbout: [
      "Pembuatan Website Perusahaan & E-Commerce Berkecepatan Tinggi",
      "Pengembangan Sistem ERP, WMS Gudang, SIAKAD Sekolah & Kasir POS Kustom",
      "Automasi AI & Chatbot Bisnis (WhatsApp Resmi Meta Cloud API & Web)",
      "Pembaca Dokumen & Faktur Otomatis (Document AI OCR)",
      "Pengembangan Perangkat Lunak Beli Putus Tanpa Biaya Sewa Per Pengguna",
    ],
  };
}

export function buildHomeJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: BRAND_INFO.shortName,
        alternateName: BRAND_INFO.alternateName,
        inLanguage: "id-ID",
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Abinest — Studio Website, Aplikasi Bisnis & Automasi AI & Chatbot Indonesia",
        url: SITE_URL,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        telephone: BRAND_INFO.telephone,
        email: BRAND_INFO.email,
        priceRange: "Rp1.500.000 - Rp12.000.000+",
        areaServed: {
          "@type": "Country",
          name: "Indonesia",
        },
        provider: { "@id": ORGANIZATION_ID },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan Pengembangan Sistem Digital Abinest",
          itemListElement: [
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "1500000",
              itemOffered: {
                "@type": "Service",
                name: "Jasa Pembuatan Website Company Profile & Toko Online Custom Indonesia",
                url: `${SITE_URL}/jasa-pembuatan-website-company-profile`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "4000000",
              itemOffered: {
                "@type": "Service",
                name: "Jasa Pembuatan Aplikasi Web Custom, Dashboard Bisnis & SaaS",
                url: `${SITE_URL}/jasa-pembuatan-aplikasi-web`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "1500000",
              itemOffered: {
                "@type": "Service",
                name: "Pembuatan Website Bisnis Jakarta & Nasional Berkecepatan Tinggi",
                url: `${SITE_URL}/jasa-pembuatan-website-jakarta`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "1500000",
              itemOffered: {
                "@type": "Service",
                name: "Pembuatan Website Bisnis & Katalog B2B Surabaya & Jawa Timur",
                url: `${SITE_URL}/jasa-pembuatan-website-surabaya`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "4000000",
              itemOffered: {
                "@type": "Service",
                name: "Pengembangan Sistem ERP & WMS Gudang Kustom Beli Putus",
                url: `${SITE_URL}/jasa-pembuatan-sistem-erp`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "4000000",
              itemOffered: {
                "@type": "Service",
                name: "Pembuatan Aplikasi Kasir POS Tanpa Biaya Bulanan Per Outlet",
                url: `${SITE_URL}/jasa-pembuatan-aplikasi-kasir-pos`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "4000000",
              itemOffered: {
                "@type": "Service",
                name: "Pembuatan SIAKAD Sekolah, Yayasan & Ujian CBT Tanpa Biaya Per Siswa",
                url: `${SITE_URL}/jasa-pembuatan-siakad-sekolah`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "IDR",
              price: "1500000",
              itemOffered: {
                "@type": "Service",
                name: "Automasi AI & Chatbot Bisnis (WhatsApp Resmi & Pembaca Faktur OCR)",
                url: `${SITE_URL}/jasa-automasi-whatsapp`,
              },
            },
          ],
        },
      },
      buildFaqNode(faqs, `${SITE_URL}/#faq`),
    ],
  };
}

export function buildServicePageJsonLd(opts: {
  name: string;
  breadcrumbLabel: string;
  path: string;
  description: string;
  startingPriceIdr: number;
  areaServed: string[];
  faqs?: { question: string; answer: string }[];
}) {
  const fullUrl = `${SITE_URL}${opts.path}`;
  const graph: Record<string, unknown>[] = [
    buildBreadcrumbNode([
      { name: "Beranda", path: "/" },
      { name: "Layanan", path: "/#layanan" },
      { name: opts.breadcrumbLabel, path: opts.path },
    ]),
    {
      "@type": "Service",
      "@id": `${fullUrl}#service`,
      name: opts.name,
      serviceType: opts.breadcrumbLabel,
      description: opts.description,
      url: fullUrl,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: opts.areaServed.map((name) => ({
        "@type": name === "Indonesia" ? "Country" : "City",
        name,
      })),
      offers: {
        "@type": "Offer",
        url: fullUrl,
        priceCurrency: "IDR",
        price: String(opts.startingPriceIdr),
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: opts.startingPriceIdr,
          priceCurrency: "IDR",
        },
        availability: "https://schema.org/InStock",
      },
    },
  ];

  if (opts.faqs && opts.faqs.length > 0) {
    graph.push(buildFaqNode(opts.faqs, `${fullUrl}#faq`));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildCaseStudyJsonLd(project: CaseStudyItem) {
  const cleanTitle = project.client.replace(/\.$/, "");
  const fullUrl = `${SITE_URL}/karya/${project.slug}`;
  const primaryImage = project.images[0]?.src
    ? `${SITE_URL}${project.images[0].src}`
    : `${SITE_URL}${DEFAULT_OG_IMAGE.url}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Beranda", path: "/" },
        { name: "Portofolio & Studi Kasus", path: "/karya" },
        { name: cleanTitle, path: `/karya/${project.slug}` },
      ]),
      {
        "@type": "CreativeWork",
        "@id": `${fullUrl}#work`,
        name: `${cleanTitle} — Studi Kasus Abinest`,
        headline: project.tagline,
        description: `${project.problem} ${project.functionalValue}`,
        url: fullUrl,
        image: primaryImage,
        inLanguage: "id-ID",
        datePublished: `${project.year}-01-15`,
        about: project.sector,
        keywords: [cleanTitle, project.sector, project.scope, "Abinest"],
        creator: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
      },
    ],
  };
}

export function buildArticleJsonLd(article: InsightArticle) {
  const fullUrl = `${SITE_URL}/wawasan/${article.slug}`;
  const wordCount = article.sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode([
        { name: "Beranda", path: "/" },
        { name: "Wawasan", path: "/wawasan" },
        { name: article.title, path: `/wawasan/${article.slug}` },
      ]),
      {
        "@type": "Article",
        "@id": `${fullUrl}#article`,
        headline: article.title,
        description: article.excerpt,
        url: fullUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": fullUrl,
        },
        image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        inLanguage: "id-ID",
        datePublished: article.publishedIso,
        dateModified: article.modifiedIso,
        wordCount,
        articleSection: article.tags[0] ?? "Wawasan Digital",
        keywords: [...article.tags, "Abinest", "abinest.id"],
        author: {
          "@type": "Person",
          name: article.authorName,
          jobTitle: article.authorRole,
          worksFor: { "@id": ORGANIZATION_ID },
        },
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}
