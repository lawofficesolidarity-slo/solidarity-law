
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomePage() {
  const { lang } = useLanguage();
  const isID = lang === "id";

  const heroTitle = isID
    ? "Layanan Hukum Profesional dan Terpercaya"
    : "Professional and Trusted Legal Services";

  const heroSubtitle = isID
    ? "Memberikan solusi hukum yang strategis, efektif, dan berorientasi pada hasil bagi individu maupun bisnis."
    : "Providing strategic, effective, and results-oriented legal solutions for individuals and businesses.";

  const heroPrimary = isID ? "Konsultasi Sekarang" : "Consult Now";
  const heroSecondary = isID ? "Lihat Area Praktik" : "View Practice Areas";

  const whyLabel = isID ? "Keunggulan Kami" : "Why Choose Us";
  const whyTitle = isID
    ? "Komitmen kami dalam memberikan layanan hukum terbaik"
    : "Our commitment to delivering outstanding legal services";

  const whyItems = isID
    ? [
        {
          title: "Pendekatan Strategis",
          desc: "Setiap perkara dianalisis secara cermat untuk menghasilkan strategi hukum yang tepat sasaran.",
        },
        {
          title: "Profesional dan Responsif",
          desc: "Kami menjunjung profesionalisme dan merespons kebutuhan klien secara cepat dan tepat.",
        },
        {
          title: "Berorientasi pada Hasil",
          desc: "Setiap langkah hukum diarahkan untuk memberikan hasil yang efektif dan bernilai bagi klien.",
        },
      ]
    : [
        {
          title: "Strategic Approach",
          desc: "Every matter is carefully analyzed to produce well-targeted legal strategies.",
        },
        {
          title: "Professional and Responsive",
          desc: "We uphold professionalism and respond to client needs promptly and effectively.",
        },
        {
          title: "Results-Oriented",
          desc: "Every legal step is directed toward delivering effective and valuable outcomes for our clients.",
        },
      ];

  const practiceLabel = isID ? "Area Praktik" : "Practice Areas";
  const practiceTitle = isID
    ? "Layanan hukum yang kami tangani"
    : "Legal services we handle";

  const practiceItems = isID
    ? [
        "Hukum Perdata",
        "Hukum Pidana",
        "Hukum Keluarga",
        "Hukum Bisnis & Korporasi",
        "Litigasi & Penyelesaian Sengketa",
        "Perizinan & Legalitas Usaha",
      ]
    : [
        "Civil Law",
        "Criminal Law",
        "Family Law",
        "Corporate & Business Law",
        "Litigation & Dispute Resolution",
        "Licensing & Business Compliance",
      ];

  const teamLabel = isID ? "Tim Kami" : "Our Team";
  const teamTitle = isID
    ? "Profesional hukum yang siap mendampingi Anda"
    : "Legal professionals ready to assist you";

  const teamMembers = [
    {
      name: "BANGKIT MAHANANTIYO, S.H., M.H.",
      role: "Managing Partner",
      image: "/bangkit.jpg",
    },
    {
      name: "SONNY HENDRAWAN, S.H.",
      role: "Partner",
      image: "/sonny.jpg",
    },
    {
      name: "ANDIKA PRASETIA SINAGA, S.H., M.H.",
      role: "Partner",
      image: "/andika.jpg",
    },
  ];

  const ctaTitle = isID
    ? "Butuh bantuan hukum?"
    : "Need legal assistance?";

  const ctaDesc = isID
    ? "Hubungi kami untuk mendiskusikan kebutuhan hukum Anda secara profesional dan terpercaya."
    : "Contact us to discuss your legal needs in a professional and trusted manner.";

  const ctaButton = isID ? "Ajukan Konsultasi" : "Request Consultation";

  const contactLabel = isID ? "Kontak Singkat" : "Quick Contact";
  const addressLabel = isID ? "Alamat" : "Address";
  const hoursLabel = isID ? "Jam Operasional" : "Office Hours";

  const hoursText = isID
    ? "Senin - Jumat, 09.00 WIB - 17.00 WIB"
    : "Monday - Friday, 09:00 WIB - 17:00 WIB";

  const sectionLabel =
    "text-sm font-bold uppercase tracking-[0.25em] text-[#B20E03]";

  const sectionTitle =
    "mt-4 text-3xl font-bold leading-tight text-[#252A30] sm:text-4xl";

  const cardStyle =
    "rounded-3xl border border-[#E7E0D7] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg";

  return (
    <>
      <main className="min-h-screen bg-[#F4F1EC]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          {/* HERO */}
          <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className={sectionLabel}>
                SOLIDARITY LAW OFFICE
              </p>

              <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight text-[#252A30] sm:text-5xl lg:text-6xl">
                {heroTitle}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#66615B] sm:text-lg">
                {heroSubtitle}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/consultation"
                  className="rounded-xl bg-[#B20E03] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#850B04]"
                >
                  {heroPrimary}
                </Link>

                <Link
                  href="/practice-areas"
                  className="rounded-xl border border-[#B20E03] px-7 py-3.5 text-sm font-semibold text-[#B20E03] transition hover:bg-[#B20E03] hover:text-white"
                >
                  {heroSecondary}
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#E7E0D7] bg-white p-8 shadow-xl">
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  {
                    title: isID ? "Integritas" : "Integrity",
                    desc: isID
                      ? "Kami menjunjung tinggi etika, tanggung jawab, dan kepercayaan klien."
                      : "We uphold ethics, responsibility, and client trust in every matter.",
                  },
                  {
                    title: isID ? "Strategi" : "Strategy",
                    desc: isID
                      ? "Kami menyusun strategi hukum yang terarah dan relevan dengan kebutuhan klien."
                      : "We develop focused legal strategies tailored to the needs of each client.",
                  },
                  {
                    title: isID
                      ? "Komitmen Profesional"
                      : "Professional Commitment",
                    desc: isID
                      ? "Kami hadir sebagai mitra hukum yang profesional, responsif, dan berorientasi pada hasil."
                      : "We stand as a professional, responsive, and results-oriented legal partner.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl border border-[#EEE8E0] bg-[#F9F7F3] p-5 ${
                      index === 2 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B20E03]">
                      {item.title}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-[#66615B]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* WHY CHOOSE US */}
          <section className="mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className={sectionLabel}>{whyLabel}</p>
              <h2 className={sectionTitle}>{whyTitle}</h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {whyItems.map((item) => (
                <div key={item.title} className={cardStyle}>
                  <div className="mb-5 h-1.5 w-12 rounded-full bg-[#B20E03]" />

                  <h3 className="text-xl font-semibold text-[#252A30]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#66615B]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* PRACTICE AREAS */}
          <section className="mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className={sectionLabel}>{practiceLabel}</p>
              <h2 className={sectionTitle}>{practiceTitle}</h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {practiceItems.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#E7E0D7] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#B20E03] hover:shadow-lg"
                >
                  <div className="mb-4 h-1 w-10 rounded-full bg-[#B20E03]" />

                  <p className="text-lg font-semibold text-[#252A30]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/practice-areas"
                className="inline-flex rounded-xl border border-[#B20E03] px-7 py-3 text-sm font-semibold text-[#B20E03] transition hover:bg-[#B20E03] hover:text-white"
              >
                {isID ? "Lihat Semua Area Praktik" : "View All Practice Areas"}
              </Link>
            </div>
          </section>

          {/* OUR TEAM */}
          <section className="mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className={sectionLabel}>{teamLabel}</p>
              <h2 className={sectionTitle}>{teamTitle}</h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-3xl border border-[#E7E0D7] bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-80 items-center justify-center bg-[#F9F7F3] p-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="max-h-full max-w-full rounded-lg object-contain"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-[#252A30]">
                      {member.name}
                    </h3>

                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#B20E03]">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/our-team"
                className="inline-flex rounded-xl border border-[#B20E03] px-7 py-3 text-sm font-semibold text-[#B20E03] transition hover:bg-[#B20E03] hover:text-white"
              >
                {isID ? "Lihat Seluruh Tim" : "View Full Team"}
              </Link>
            </div>
          </section>

          {/* CTA */}
          <section className="mt-24 rounded-[2.5rem] bg-[#252A30] px-8 py-14 text-center shadow-xl sm:px-12">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D2B48C]">
              SOLIDARITY LAW OFFICE
            </p>

            <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
              {ctaTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#E1E1E1] sm:text-lg">
              {ctaDesc}
            </p>

            <div className="mt-8">
              <Link
                href="/consultation"
                className="inline-flex rounded-xl bg-[#B20E03] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D12A1E]"
              >
                {ctaButton}
              </Link>
            </div>
          </section>

          {/* QUICK CONTACT */}
          <section className="mt-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className={sectionLabel}>{contactLabel}</p>

              <h2 className={sectionTitle}>
                {isID ? "Hubungi Kami" : "Get in Touch"}
              </h2>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              <div className={cardStyle}>
                <h3 className="text-lg font-semibold text-[#252A30]">
                  {addressLabel}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#66615B]">
                  Ruko Jagalan No. 32E, Kel. Jagalan, Kec. Semarang Tengah,
                  Kota Semarang, Provinsi Jawa Tengah.
                </p>
              </div>

              <div className={cardStyle}>
                <h3 className="text-lg font-semibold text-[#252A30]">
                  WhatsApp
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#66615B]">
                  0819-2500-001
                </p>

                <a
                  href="https://wa.me/628192500001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-bold text-[#B20E03] transition hover:text-[#850B04]"
                >
                  {isID ? "Chat Sekarang" : "Chat Now"}
                </a>
              </div>

              <div className={cardStyle}>
                <h3 className="text-lg font-semibold text-[#252A30]">
                  {hoursLabel}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#66615B]">
                  {hoursText}
                  <br />
                  {isID ? "Tanggal merah LIBUR" : "Closed on public holidays"}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
