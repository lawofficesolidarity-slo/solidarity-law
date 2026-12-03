
"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function PracticeAreasPage() {
  const { lang } = useLanguage();
  const isID = lang === "id";

  const label = isID ? "Bidang Praktik" : "Practice Areas";
  const heading = isID
    ? "Layanan hukum yang kami tangani"
    : "Legal services we handle";
  const intro = isID
    ? "Solidarity Law Office memberikan layanan hukum yang komprehensif bagi individu, perusahaan, dan institusi. Setiap bidang praktik kami tangani dengan pendekatan yang strategis, profesional, dan berorientasi pada solusi."
    : "Solidarity Law Office provides comprehensive legal services for individuals, corporations, and institutions. Each practice area is handled with a strategic, professional, and solution-oriented approach.";

  const areas = isID
    ? [
        {
          title: "Hukum Perdata",
          description:
            "Menangani berbagai permasalahan hukum perdata, termasuk sengketa, wanprestasi, dan penyusunan perjanjian secara profesional dan strategis.",
        },
        {
          title: "Hukum Pidana",
          description:
            "Memberikan pendampingan hukum dalam perkara pidana, baik pada tahap penyelidikan, penyidikan, hingga proses persidangan.",
        },
        {
          title: "Hukum Keluarga",
          description:
            "Menangani perkara keluarga seperti perceraian, hak asuh anak, dan warisan dengan pendekatan yang bijak dan solutif.",
        },
        {
          title: "Hukum Bisnis & Korporasi",
          description:
            "Memberikan layanan hukum bagi perusahaan, termasuk aspek operasional, kepatuhan, dan pengelolaan risiko hukum.",
        },
        {
          title: "Litigasi & Penyelesaian Sengketa",
          description:
            "Mewakili klien dalam proses litigasi di pengadilan maupun penyelesaian sengketa di luar pengadilan.",
        },
        {
          title: "Pendirian Perusahaan",
          description:
            "Membantu proses pendirian badan usaha secara legal dan sesuai regulasi yang berlaku.",
        },
        {
          title: "Perizinan & Legalitas Usaha",
          description:
            "Mengurus perizinan dan memastikan kegiatan usaha berjalan sesuai ketentuan hukum.",
        },
        {
          title: "Kontrak & Drafting Agreement",
          description:
            "Menyusun dan meninjau kontrak untuk memastikan perlindungan hukum yang optimal.",
        },
        {
          title: "Merger & Akuisisi (M&A)",
          description:
            "Memberikan pendampingan hukum dalam proses merger, akuisisi, dan restrukturisasi perusahaan.",
        },
        {
          title: "Kepailitan & PKPU",
          description:
            "Menangani perkara kepailitan dan penundaan kewajiban pembayaran utang secara profesional.",
        },
        {
          title: "Hukum Properti & Pertanahan",
          description:
            "Menangani aspek hukum terkait properti dan pertanahan, termasuk sengketa dan legalitas.",
        },
        {
          title: "Hukum Ketenagakerjaan",
          description:
            "Memberikan solusi hukum dalam hubungan kerja antara perusahaan dan tenaga kerja.",
        },
        {
          title: "Hukum Pajak",
          description:
            "Memberikan konsultasi dan pendampingan terkait kewajiban perpajakan.",
        },
      ]
    : [
        {
          title: "Civil Law",
          description:
            "Handling a wide range of civil matters, including disputes, breaches of contract, and legal agreements with a strategic approach.",
        },
        {
          title: "Criminal Law",
          description:
            "Providing legal assistance in criminal cases from investigation to court proceedings.",
        },
        {
          title: "Family Law",
          description:
            "Handling family-related matters such as divorce, child custody, and inheritance with a thoughtful approach.",
        },
        {
          title: "Corporate & Business Law",
          description:
            "Delivering legal services for companies, including compliance, operations, and risk management.",
        },
        {
          title: "Litigation & Dispute Resolution",
          description:
            "Representing clients in court litigation and alternative dispute resolution processes.",
        },
        {
          title: "Company Establishment",
          description:
            "Assisting in the legal establishment of business entities in compliance with regulations.",
        },
        {
          title: "Licensing & Business Compliance",
          description:
            "Ensuring business operations comply with legal and regulatory requirements.",
        },
        {
          title: "Contract Drafting & Review",
          description:
            "Drafting and reviewing agreements to ensure optimal legal protection.",
        },
        {
          title: "Merger & Acquisition (M&A)",
          description:
            "Providing legal support in mergers, acquisitions, and corporate restructuring.",
        },
        {
          title: "Bankruptcy & Suspension of Debt Payment (PKPU)",
          description:
            "Handling bankruptcy and debt restructuring cases professionally.",
        },
        {
          title: "Property & Land Law",
          description:
            "Managing legal aspects of property and land, including disputes and ownership.",
        },
        {
          title: "Employment Law",
          description:
            "Providing legal solutions in employer-employee relations.",
        },
        {
          title: "Tax Law",
          description:
            "Offering legal advice and assistance related to taxation matters.",
        },
      ];

  return (
    <main className="min-h-screen bg-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        {/* PAGE HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <h1 className="mt-4 text-3xl font-bold text-[#252A30] sm:text-4xl">
            {label}
          </h1>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B20E03]" />

          <h2 className="mt-7 text-2xl font-semibold text-[#252A30] sm:text-3xl">
            {heading}
          </h2>

          <p className="mt-6 text-base leading-8 text-[#66615B] sm:text-lg">
            {intro}
          </p>
        </div>

        {/* PRACTICE AREAS GRID */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {areas.map((area, index) => (
            <article
              key={area.title}
              className="group rounded-[2rem] border border-[#E7E0D7] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B20E03] hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#B20E03]/20 bg-[#B20E03]/5 transition group-hover:bg-[#B20E03]">
                <span className="text-sm font-bold text-[#B20E03] transition group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-semibold leading-snug text-[#252A30] transition group-hover:text-[#B20E03]">
                {area.title}
              </h3>

              <div className="my-5 h-1 w-10 rounded-full bg-[#D2B48C]" />

              <p className="text-sm leading-8 text-[#66615B]">
                {area.description}
              </p>
            </article>
          ))}
        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-20 rounded-[2rem] bg-[#252A30] px-8 py-12 text-center shadow-lg sm:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D2B48C]">
            SOLIDARITY LAW OFFICE
          </p>

          <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
            {isID
              ? "Kami Siap Mendampingi Permasalahan Hukum Anda"
              : "We Are Ready to Assist with Your Legal Matters"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#E1E1E1]">
            {isID
              ? "Konsultasikan kebutuhan hukum Anda bersama tim profesional Solidarity Law Office."
              : "Discuss your legal needs with the professional team at Solidarity Law Office."}
          </p>

          <a
            href="/consultation"
            className="mt-8 inline-flex rounded-xl bg-[#B20E03] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D12A1E]"
          >
            {isID ? "Konsultasi Sekarang" : "Consult Now"}
          </a>
        </div>

      </div>
    </main>
  );
}
