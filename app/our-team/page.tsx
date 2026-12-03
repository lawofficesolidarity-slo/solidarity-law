
"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { content } from "@/lib/content";

export default function OurTeamPage() {
  const { lang } = useLanguage();
  const team = content[lang].team;

  const sectionLabel =
    "text-xs font-bold uppercase tracking-[0.3em] text-[#B20E03]";

  const dividerLine =
    "h-px flex-1 bg-gradient-to-r from-transparent via-[#D2B48C] to-transparent";

  return (
    <main className="min-h-screen bg-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        {/* PAGE HEADER */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <h1 className="mt-5 text-3xl font-bold text-[#252A30] sm:text-4xl">
            {team.label}
          </h1>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B20E03]" />

          <div className="mt-8 space-y-5 text-base leading-8 text-[#66615B] sm:text-lg">
            {team.title.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* LAWYER SECTION */}
        <section className="mt-20">
          <div className="my-16 flex items-center gap-4">
            <div className={dividerLine} />
            <div className={sectionLabel}>
              {lang === "id" ? "Advokat" : "Lawyers"}
            </div>
            <div className={dividerLine} />
          </div>

          {team.members.map((member, index) => (
            <div key={member.name}>
              <article className="grid items-start gap-10 rounded-[2rem] border border-[#E7E0D7] bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-8 lg:grid-cols-[360px_1fr]">

                {/* PROFILE */}
                <div>
                  <div className="flex h-[460px] items-center justify-center overflow-hidden rounded-2xl border border-[#E7E0D7] bg-[#F9F7F3] p-2">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full rounded-xl object-contain"
                    />
                  </div>

                  <div className="mt-6 text-center lg:text-left">
                    <h2 className="text-lg font-bold leading-relaxed text-[#252A30]">
                      {member.name}
                    </h2>

                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-[#B20E03]">
                      {member.role}
                    </p>

                    <div className="mt-4 h-1 w-12 rounded-full bg-[#D2B48C] mx-auto lg:mx-0" />
                  </div>
                </div>

                {/* BIOGRAPHY */}
                <div className="space-y-4 pt-2 text-justify text-[15px] leading-8 text-[#514D48] sm:text-base">
                  {(member.bio || (lang === "id" ? "Biografi belum tersedia." : "Biography not available."))
                    .split("\n\n")
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>

              </article>

              {index !== team.members.length - 1 && (
                <div className="my-16 flex items-center gap-4">
                  <div className={dividerLine} />
                  <div className="h-2 w-2 rounded-full bg-[#B20E03]" />
                  <div className={dividerLine} />
                </div>
              )}
            </div>
          ))}
        </section>

        {/* PARALEGAL SECTION */}
        {team.paralegals && team.paralegals.length > 0 && (
          <section className="mt-20">

            <div className="my-16 flex items-center gap-4">
              <div className={dividerLine} />
              <div className={sectionLabel}>
                Paralegal
              </div>
              <div className={dividerLine} />
            </div>

            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {team.paralegals.map((person) => (
                <article
                  key={person.name}
                  className="overflow-hidden rounded-[2rem] border border-[#E7E0D7] bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-[360px] items-center justify-center overflow-hidden rounded-2xl bg-[#F9F7F3] p-2">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-full w-full rounded-xl object-contain"
                    />
                  </div>

                  <h3 className="mt-5 px-2 text-base font-bold leading-relaxed text-[#252A30]">
                    {person.name}
                  </h3>

                  <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-[#B20E03]" />
                </article>
              ))}
            </div>

          </section>
        )}

        {/* BOTTOM BRANDING */}
        <div className="mt-24 rounded-[2rem] bg-[#252A30] px-8 py-10 text-center shadow-lg">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D2B48C]">
            SOLIDARITY LAW OFFICE
          </p>

          <p className="mt-3 text-sm text-white">
            {lang === "id"
              ? "Profesional, Responsif, dan Terpercaya."
              : "Professional, Responsive, and Trusted."}
          </p>
        </div>

      </div>
    </main>
  );
}
