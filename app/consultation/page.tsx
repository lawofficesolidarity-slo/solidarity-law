
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function ConsultationPage() {
  const { lang } = useLanguage();
  const isID = lang === "id";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) {
      setError(
        isID
          ? "Mohon lengkapi nama, nomor HP, dan kebutuhan konsultasi Anda."
          : "Please complete your name, phone number, and consultation details."
      );
      return;
    }

    const text = `
${isID ? "PERMOHONAN KONSULTASI HUKUM" : "LEGAL CONSULTATION REQUEST"}

${isID ? "Nama Lengkap" : "Full Name"}: ${form.name}
${isID ? "No. HP / WhatsApp" : "Phone / WhatsApp"}: ${form.phone}
${isID ? "Alamat" : "Address"}: ${form.address || "-"}

${isID ? "Uraian Kebutuhan Konsultasi" : "Consultation Details"}:
${form.message}

---
SOLIDARITY LAW OFFICE
    `;

    const encoded = encodeURIComponent(text);
    window.open(
      `https://wa.me/628192500001?text=${encoded}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const inputClass =
    "w-full rounded-xl border border-[#E7E0D7] bg-[#F9F7F3] px-4 py-3.5 text-sm text-[#252A30] outline-none transition placeholder:text-[#99918A] focus:border-[#B20E03] focus:bg-white focus:ring-2 focus:ring-[#B20E03]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#252A30]";

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <h1 className="mt-5 text-3xl font-bold text-[#252A30] sm:text-4xl lg:text-5xl">
            {isID ? "Konsultasi Hukum" : "Legal Consultation"}
          </h1>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#B20E03]" />

          <p className="mt-6 text-base leading-8 text-[#66615B] sm:text-lg">
            {isID
              ? "Sampaikan permasalahan dan kebutuhan hukum Anda kepada tim Solidarity Law Office. Kami siap membantu dengan layanan yang profesional, responsif, dan tepat sasaran."
              : "Share your legal concerns and needs with the Solidarity Law Office team. We are ready to assist you with professional, responsive, and well-targeted legal services."}
          </p>
        </div>

        {/* FORM LAYOUT */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* INFORMATION PANEL */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#252A30] p-8 text-white shadow-lg sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D2B48C]">
                {isID ? "Layanan Kami" : "Our Services"}
              </p>

              <h2 className="mt-5 text-2xl font-bold leading-relaxed sm:text-3xl">
                {isID
                  ? "Mari Diskusikan Kebutuhan Hukum Anda"
                  : "Let's Discuss Your Legal Needs"}
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-300">
                {isID
                  ? "Isi formulir konsultasi dengan informasi yang jelas agar tim kami dapat memahami kebutuhan hukum Anda."
                  : "Complete the consultation form with clear information so our team can understand your legal needs."}
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D2B48C]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">
                      {isID ? "Konsultasi Hukum" : "Legal Consultation"}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-300">
                      {isID
                        ? "Sampaikan permasalahan hukum yang sedang Anda hadapi."
                        : "Tell us about the legal matters you are facing."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D2B48C]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3l2 5-2 1a12 12 0 0 0 7 7l1-2 5 2v3a2 2 0 0 1-2 2A18 18 0 0 1 3 5Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">
                      {isID ? "Respons Cepat" : "Prompt Response"}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-300">
                      {isID
                        ? "Permohonan konsultasi diteruskan langsung melalui WhatsApp."
                        : "Your consultation request is forwarded directly through WhatsApp."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D2B48C]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">
                      {isID ? "Pendampingan Profesional" : "Professional Assistance"}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-300">
                      {isID
                        ? "Dukungan hukum sesuai kebutuhan dan permasalahan Anda."
                        : "Legal support tailored to your needs and circumstances."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-white/15 pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D2B48C]">
                SOLIDARITY LAW OFFICE
              </p>
              <p className="mt-2 text-sm text-gray-300">
                {isID
                  ? "Profesional, Responsif, dan Terpercaya."
                  : "Professional, Responsive, and Trusted."}
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-[2rem] border border-[#E7E0D7] bg-white p-7 shadow-sm sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B20E03]">
                {isID ? "Formulir Online" : "Online Form"}
              </p>

              <h2 className="mt-3 text-2xl font-bold text-[#252A30]">
                {isID ? "Data Konsultasi" : "Consultation Details"}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#66615B]">
                {isID
                  ? "Silakan lengkapi informasi berikut. Kolom bertanda * wajib diisi."
                  : "Please complete the following information. Fields marked * are required."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              {/* NAME */}
              <div>
                <label htmlFor="name" className={labelClass}>
                  {isID ? "Nama Lengkap" : "Full Name"} *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={isID ? "Masukkan nama lengkap" : "Enter your full name"}
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>

              {/* PHONE */}
              <div>
                <label htmlFor="phone" className={labelClass}>
                  {isID ? "No. HP / WhatsApp" : "Phone / WhatsApp"} *
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={isID ? "Contoh: 081234567890" : "Example: +6281234567890"}
                  autoComplete="tel"
                  required
                  className={inputClass}
                />
              </div>

              {/* ADDRESS */}
              <div>
                <label htmlFor="address" className={labelClass}>
                  {isID ? "Alamat" : "Address"}
                  <span className="ml-2 font-normal text-[#99918A]">
                    ({isID ? "Opsional" : "Optional"})
                  </span>
                </label>

                <input
                  id="address"
                  name="address"
                  type="text"
                  value={form.address}
                  onChange={handleChange}
                  placeholder={isID ? "Masukkan alamat Anda" : "Enter your address"}
                  autoComplete="street-address"
                  className={inputClass}
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label htmlFor="message" className={labelClass}>
                  {isID
                    ? "Uraian Kebutuhan Konsultasi"
                    : "Consultation Details"} *
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={
                    isID
                      ? "Tuliskan permasalahan atau kebutuhan hukum yang ingin Anda konsultasikan..."
                      : "Describe the legal issue or needs you would like to discuss..."
                  }
                  rows={6}
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* ERROR */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#B20E03] px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#850B04] focus:outline-none focus:ring-4 focus:ring-[#B20E03]/20"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.2 4.4 4.5-1.2A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.7.7.7-2.6-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.4-.5.2-.4c.1-.1 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.8 3.4.5.2.9.4 1.2.4.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2-.1 0-.2-.1-.4-.2Z" />
                </svg>

                {isID ? "Kirim Permohonan via WhatsApp" : "Send Request via WhatsApp"}
              </button>

              <p className="text-center text-xs leading-6 text-[#99918A]">
                {isID
                  ? "Dengan menekan tombol di atas, Anda akan diarahkan ke WhatsApp untuk mengirimkan permohonan konsultasi."
                  : "By clicking the button above, you will be redirected to WhatsApp to send your consultation request."}
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
