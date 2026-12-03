
"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function ArticlesPage() {
  const { lang } = useLanguage();
  const isID = lang === "id";

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F4F1EC] px-6 py-20">
      <div className="mx-auto w-full max-w-3xl text-center">

        {/* BRAND */}
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#B20E03]">
          SOLIDARITY LAW OFFICE
        </p>

        {/* DECORATION */}
        <div className="mx-auto mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#D2B48C]" />
          <div className="h-2 w-2 rounded-full bg-[#B20E03]" />
          <div className="h-px w-16 bg-[#D2B48C]" />
        </div>

        {/* ICON */}
        <div className="mx-auto mt-10 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#E7E0D7] bg-white shadow-sm">
          <svg
            className="h-12 w-12 text-[#B20E03]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 4h8l4 4v12H4V4h4Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 4v4h4M8 12h8M8 16h8"
            />
          </svg>
        </div>

        {/* CONTENT */}
        <h1 className="mt-8 text-3xl font-bold tracking-wide text-[#252A30] sm:text-5xl">
          {isID ? "SEGERA HADIR" : "COMING SOON"}
        </h1>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B20E03]" />

        <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#66615B] sm:text-lg">
          {isID
            ? "Halaman artikel Solidarity Law Office sedang dalam tahap pengembangan. Nantikan berbagai informasi, wawasan, dan edukasi hukum yang akan kami hadirkan untuk Anda."
            : "The Solidarity Law Office articles page is currently under development. Stay tuned for legal information, insights, and educational content that we will share with you."}
        </p>

        {/* FOOTER LABEL */}
        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-[#99918A]">
          {isID
            ? "Informasi Hukum • Wawasan • Edukasi"
            : "Legal Information • Insights • Education"}
        </p>

      </div>
    </main>
  );
}
