
"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function AboutPage() {
  const { lang } = useLanguage();
  const isID = lang === "id";

  const label = isID ? "Tentang Kami" : "About Us";

  const paragraphs = isID
    ? [
        "Solidarity Law Office adalah firma hukum yang didirikan dengan menjunjung tinggi nilai integritas, profesionalisme, serta komitmen terhadap tegaknya keadilan. Kami hadir sebagai mitra hukum yang terpercaya bagi individu, korporasi, maupun institusi dalam menghadapi berbagai permasalahan hukum yang semakin kompleks dan dinamis.",
        "Didukung oleh tim profesional yang berpengalaman, kami mengedepankan pendekatan yang strategis, solutif, dan berbasis pada analisis hukum yang komprehensif. Setiap layanan yang kami berikan tidak hanya berorientasi pada ketepatan yuridis, tetapi juga disesuaikan dengan kebutuhan, kepentingan, dan tujuan klien secara menyeluruh.",
        "Kami memahami bahwa setiap perkara memiliki karakteristik yang unik. Oleh karena itu, setiap penanganan perkara dilakukan dengan penuh tanggung jawab, ketelitian, serta menjunjung tinggi prinsip kerahasiaan dan etika profesi hukum. Komitmen kami adalah memberikan pendampingan hukum yang profesional, responsif, dan berorientasi pada hasil terbaik bagi klien.",
        "Bagi Solidarity Law Office, hukum bukan sekadar norma tertulis, melainkan instrumen untuk memberikan perlindungan, kepastian, dan keadilan. Dengan semangat dedikasi dan empati, kami senantiasa hadir untuk memberikan solusi hukum yang efektif, berkelanjutan, dan bernilai strategis.",
      ]
    : [
        "Solidarity Law Office is a law firm founded on the principles of integrity, professionalism, and a strong commitment to justice. We serve as a trusted legal partner for individuals, corporations, and institutions in addressing increasingly complex and dynamic legal challenges.",
        "Supported by experienced legal professionals, we emphasize a strategic, solution-oriented, and analytically grounded approach. Every legal service we provide is not only aimed at juridical accuracy, but is also carefully aligned with each client's specific needs, interests, and objectives.",
        "We understand that every legal matter carries its own unique characteristics. For that reason, every case is handled with responsibility, precision, and strict adherence to confidentiality and professional ethics. Our commitment is to provide legal representation that is professional, responsive, and oriented toward achieving the best possible outcome for our clients.",
        "For Solidarity Law Office, the law is not merely a set of written rules, but an instrument of protection, certainty, and justice. With dedication and empathy, we remain committed to delivering legal solutions that are effective, sustainable, and strategically valuable.",
      ];

  return (
    <main className="min-h-screen bg-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        {/* PAGE TITLE */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <h1 className="mt-4 text-3xl font-bold text-[#252A30] sm:text-4xl">
            {label}
          </h1>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B20E03]" />
        </div>

        {/* ABOUT CONTENT */}
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[360px_1fr]">

          {/* PROFILE IMAGE */}
          <div className="rounded-[2rem] border border-[#E7E0D7] bg-white p-3 shadow-lg">
            <div className="overflow-hidden rounded-[1.5rem]">
              <img
                src="/bangkit.jpg"
                alt="Bangkit Mahanantiyo"
                className="h-[500px] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="rounded-[2rem] border border-[#E7E0D7] bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-7 h-1.5 w-14 rounded-full bg-[#B20E03]" />

            <div className="space-y-6 text-justify text-[15px] leading-8 text-[#514D48] sm:text-base">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E7E0D7] pt-6">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#B20E03]">
                SOLIDARITY LAW OFFICE
              </p>
              <p className="mt-2 text-sm text-[#66615B]">
                {isID
                  ? "Profesional, Responsif, dan Terpercaya."
                  : "Professional, Responsive, and Trusted."}
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
