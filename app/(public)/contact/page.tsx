
"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { lang } = useLanguage();

  const isID = lang === "id";

  const title = isID ? "Kontak Kami" : "Contact Us";
  const heading = isID
    ? "Hubungi Solidarity Law Office"
    : "Get in Touch with Solidarity Law Office";

  const intro = isID
    ? "Kami siap membantu kebutuhan hukum Anda dengan layanan yang profesional, responsif, dan tepat sasaran."
    : "We are ready to assist your legal needs with professional, responsive, and well-targeted legal services.";

  const addressLabel = isID ? "Alamat Kantor" : "Office Address";
  const operationalLabel = isID
    ? "Hari dan Jam Operasional"
    : "Operating Days and Hours";
  const holidayNoteLabel = isID ? "Catatan" : "Note";

  const daysText = isID ? "Senin - Jumat" : "Monday - Friday";
  const hoursText = isID
    ? "Pukul 09.00 WIB - 17.00 WIB"
    : "09:00 AM - 05:00 PM WIB";
  const holidayNote = isID
    ? "Tanggal merah LIBUR"
    : "Closed on public holidays";

  const address =
    "Ruko Jagalan No. 32E, Kel. Jagalan, Kec. Semarang Tengah, Kota Semarang, Provinsi Jawa Tengah.";

  const whatsappDisplay = "0819-2500-001";
  const whatsappLink = "https://wa.me/628192500001";

  const emailAddress = "lawofficesolidarity@gmail.com";
  const emailLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
    isID ? "Permohonan Konsultasi Hukum" : "Legal Consultation Request"
  )}`;

  const instagramHandle = "@solidarity.lawoffice";
  const instagramLink = "https://instagram.com/solidarity.lawoffice";

  const tiktokHandle = "@solidaritylawoffice_slo";
  const tiktokLink = "https://www.tiktok.com/@solidaritylawoffice_slo";

  const mapLink =
    "https://www.google.com/maps?q=Ruko%20Jagalan%20No.%2032E%2C%20Semarang&output=embed";

  const cardClass =
    "rounded-[1.75rem] border border-[#E7E0D7] bg-white p-7 shadow-sm sm:p-8";

  const labelClass =
    "text-xs font-bold uppercase tracking-[0.2em] text-[#B20E03]";

  const headingClass =
    "mt-3 text-xl font-bold text-[#252A30]";

  const linkClass =
    "font-medium text-[#B20E03] transition hover:text-[#850B04] hover:underline";

  return (
    <main className="min-h-screen bg-[#F4F1EC]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#B20E03]">
            {title}
          </p>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-[#252A30] sm:text-4xl lg:text-5xl">
            {heading}
          </h1>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#B20E03]" />

          <p className="mt-7 text-base leading-8 text-[#66615B] sm:text-lg">
            {intro}
          </p>
        </div>

        {/* CONTACT CONTENT */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-2">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">

            {/* ADDRESS */}
            <div className={cardClass}>
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FBEAE8]">
                  <svg
                    className="h-6 w-6 text-[#B20E03]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z"
                    />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>

                <div>
                  <p className={labelClass}>{addressLabel}</p>
                  <h2 className={headingClass}>Solidarity Law Office</h2>
                  <p className="mt-3 text-sm leading-7 text-[#66615B] sm:text-base">
                    {address}
                  </p>
                </div>
              </div>
            </div>

            {/* OPERATIONAL HOURS */}
            <div className={cardClass}>
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FBEAE8]">
                  <svg
                    className="h-6 w-6 text-[#B20E03]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 7v5l3 2"
                    />
                  </svg>
                </div>

                <div className="flex-1">
                  <p className={labelClass}>{operationalLabel}</p>

                  <div className="mt-4 space-y-3 text-sm text-[#514D48] sm:text-base">
                    <div className="flex items-center justify-between gap-4 border-b border-[#E7E0D7] pb-3">
                      <span>{isID ? "Hari" : "Days"}</span>
                      <span className="font-semibold text-[#252A30]">
                        {daysText}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 border-b border-[#E7E0D7] pb-3">
                      <span>{isID ? "Waktu" : "Hours"}</span>
                      <span className="text-right font-semibold text-[#252A30]">
                        {hoursText}
                      </span>
                    </div>

                    <div className="pt-1">
                      <span className="font-semibold text-[#B20E03]">
                        {holidayNoteLabel}:{" "}
                      </span>
                      {holidayNote}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTACT INFORMATION */}
            <div className={cardClass}>
              <p className={labelClass}>
                {isID ? "Informasi Kontak" : "Contact Information"}
              </p>

              <h2 className={headingClass}>
                {isID ? "Terhubung dengan Kami" : "Connect with Us"}
              </h2>

              <div className="mt-6 space-y-5">

                {/* WHATSAPP */}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBEAE8] text-[#B20E03]">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.2 4.4 4.5-1.2A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.7.7.7-2.6-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.4-.5.2-.4c.1-.1 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.8 3.4.5.2.9.4 1.2.4.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2-.1 0-.2-.1-.4-.2Z" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#99918A]">
                      WhatsApp
                    </p>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {whatsappDisplay}
                    </a>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBEAE8] text-[#B20E03]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#99918A]">
                      Email
                    </p>
                    <a href={emailLink} className={`${linkClass} break-all`}>
                      {emailAddress}
                    </a>
                  </div>
                </div>

                {/* INSTAGRAM */}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBEAE8] text-[#B20E03]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#99918A]">
                      Instagram
                    </p>
                    <a
                      href={instagramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {instagramHandle}
                    </a>
                  </div>
                </div>

                {/* TIKTOK */}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBEAE8] text-[#B20E03]">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.6 6.2a5.5 5.5 0 0 1-3.4-3.7V2h-3.8v13.7a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.2a6.6 6.6 0 1 0 5.7 6.5V8.8a9.2 9.2 0 0 0 5.1 1.5V6.5c-.6 0-1.2-.1-1.7-.3Z" />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#99918A]">
                      TikTok
                    </p>
                    <a
                      href={tiktokLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {tiktokHandle}
                    </a>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-[#B20E03] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#850B04]"
                >
                  {isID ? "Chat WhatsApp" : "Chat on WhatsApp"}
                </a>

                <a
                  href={emailLink}
                  className="inline-flex items-center justify-center rounded-xl border border-[#252A30] px-6 py-3 text-sm font-bold text-[#252A30] transition hover:bg-[#252A30] hover:text-white"
                >
                  {isID ? "Kirim Email" : "Send Email"}
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - MAP */}
          <div className="flex min-h-[500px] flex-col overflow-hidden rounded-[1.75rem] border border-[#E7E0D7] bg-white p-3 shadow-sm lg:min-h-full">
            <div className="flex items-center justify-between gap-4 px-4 py-4">
              <div>
                <p className={labelClass}>
                  {isID ? "Lokasi Kami" : "Our Location"}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#252A30]">
                  Semarang, Jawa Tengah
                </h2>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FBEAE8] text-[#B20E03]">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
            </div>

            <iframe
              title="Solidarity Law Office Map"
              src={mapLink}
              className="min-h-[480px] w-full flex-1 rounded-2xl border-0 lg:min-h-[650px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <p className="px-4 py-4 text-sm text-[#66615B]">
              {isID
                ? "Kunjungi kantor kami di alamat yang tertera."
                : "Visit our office at the address listed above."}
            </p>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-20 rounded-[2rem] bg-[#252A30] px-8 py-12 text-center shadow-lg sm:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D2B48C]">
            SOLIDARITY LAW OFFICE
          </p>

          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            {isID
              ? "Kami Siap Membantu Anda"
              : "We Are Ready to Help You"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            {isID
              ? "Jangan ragu untuk menghubungi kami dan konsultasikan kebutuhan hukum Anda."
              : "Do not hesitate to contact us and discuss your legal needs with our team."}
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#B20E03] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#850B04]"
          >
            {isID ? "Hubungi Kami Sekarang" : "Contact Us Now"}
          </a>
        </div>

      </div>
    </main>
  );
}
