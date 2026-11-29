import { ArrowUpRight, Play } from "lucide-react";

export const ABINEST_SOCIALS = {
  instagram: {
    name: "Instagram",
    handle: "@setiadjie_abi",
    url: "https://www.instagram.com/setiadjie_abi",
    demoHeadline: "Highlight Demo Proyek Asli",
    demoDesc:
      "Lihat rekaman layar proyek nyata website, kasir POS, ERP & automasi langsung di Highlight Instagram.",
    footerSubtitle: "Highlight Video Demo",
  },
  tiktok: {
    name: "TikTok",
    handle: "@abinest.id",
    url: "https://www.tiktok.com/@abinest.id",
    demoHeadline: "Video Singkat Sistem Abinest",
    demoDesc:
      "Tonton demo singkat cara kerja aplikasi & website klien Abinest dalam format klip cepat.",
    footerSubtitle: "Klip Video Demo",
  },
} as const;

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.34 6.34 0 0 0-.86-.06A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
    </svg>
  );
}

export function SocialDemoBadges({
  variant = "demo",
}: {
  variant?: "demo" | "footer";
}) {
  const channels = [
    {
      key: "instagram",
      ...ABINEST_SOCIALS.instagram,
      icon: InstagramIcon,
      badgeBg: "bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    },
    {
      key: "tiktok",
      ...ABINEST_SOCIALS.tiktok,
      icon: TikTokIcon,
      badgeBg: "bg-[#111318]",
    },
  ] as const;

  if (variant === "footer") {
    return (
      <div className="space-y-3 pt-1">
        <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#6B7280]">
          <Play className="w-3 h-3 fill-current text-[#111111]" />
          <span>Lihat Demo Video Proyek Asli</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {channels.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.key}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka profil ${ch.name} ${ch.handle} untuk melihat video demo proyek Abinest`}
                className="group flex items-center justify-between gap-3 rounded-[14px] border border-[#E2E4E9] bg-white hover:border-[#111111] px-3.5 py-2.5 shadow-[0_6px_18px_-14px_rgba(17,19,24,0.16)] transition-all"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-[10px] ${ch.badgeBg} text-white inline-flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[#111111] leading-tight truncate">
                      {ch.name}
                    </div>
                    <div className="text-[11.5px] text-[#6B7280] leading-tight truncate mt-0.5">
                      {ch.handle}
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-[#111111] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>Klik di sini</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#111111]" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[22px] border border-[#E2E4E9] bg-white p-5 sm:p-6 shadow-[0_14px_34px_-24px_rgba(17,19,24,0.14)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
            <Play className="w-3 h-3 fill-current text-[#111111]" />
            <span>Video Demo Proyek Asli · Kanal Resmi Abinest</span>
          </div>
          <p className="text-[14px] text-[#4B5563]">
            Ingin melihat rekaman layar proyek nyata yang sudah berjalan? Pilih
            profil resmi Abinest di bawah ini untuk langsung diarahkan ke
            koleksi video demo.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {channels.map((ch) => {
          const Icon = ch.icon;
          return (
            <a
              key={ch.key}
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka ${ch.name} ${ch.handle} untuk melihat video demo proyek asli Abinest`}
              className="group rounded-[16px] border border-[#E5E7EB] bg-[#FAF9FB] hover:bg-white hover:border-[#111111] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span
                  className={`w-11 h-11 rounded-[12px] ${ch.badgeBg} text-white inline-flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[15.5px] font-semibold text-[#111111]">
                      {ch.name} Abinest
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#E5E7EB] text-[11.5px] font-mono text-[#4B5563]">
                      {ch.handle}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.5] text-[#4B5563]">
                    {ch.demoDesc}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#111318] text-white text-[12.5px] font-semibold shrink-0 group-hover:bg-[#262933] transition-colors self-start sm:self-center">
                <span>Klik di sini</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
