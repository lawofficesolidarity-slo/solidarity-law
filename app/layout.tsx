
import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Solidarity Law Office",
  description:
    "Solidarity Law Office menyediakan layanan pengacara, advokat, konsultasi hukum, dan pendampingan hukum profesional untuk wilayah Semarang, Jawa Tengah, Yogyakarta, Jabodetabek, Banten, dan berbagai wilayah lainnya.",

  keywords: [
    // SEMARANG
    "Pengacara Semarang",
    "Kantor Hukum Semarang",
    "Jasa Konsultasi Hukum Semarang",
    "Advokat Semarang",
    "Pengacara Kota Semarang",
    "Kantor Hukum Kota Semarang",
    "Jasa Konsultasi Hukum Kota Semarang",
    "Advokat Kota Semarang",

    // KENDAL
    "Pengacara Kendal",
    "Kantor Hukum Kendal",
    "Jasa Konsultasi Hukum Kendal",
    "Advokat Kendal",

    // DEMAK
    "Pengacara Demak",
    "Kantor Hukum Demak",
    "Jasa Konsultasi Hukum Demak",
    "Advokat Demak",

    // KUDUS
    "Pengacara Kudus",
    "Kantor Hukum Kudus",
    "Jasa Konsultasi Hukum Kudus",
    "Advokat Kudus",

    // JEPARA
    "Pengacara Jepara",
    "Kantor Hukum Jepara",
    "Jasa Konsultasi Hukum Jepara",
    "Advokat Jepara",

    // PATI
    "Pengacara Pati",
    "Kantor Hukum Pati",
    "Jasa Konsultasi Hukum Pati",
    "Advokat Pati",

    // BATANG
    "Pengacara Batang",
    "Kantor Hukum Batang",
    "Jasa Konsultasi Hukum Batang",
    "Advokat Batang",

    // PEKALONGAN
    "Pengacara Pekalongan",
    "Kantor Hukum Pekalongan",
    "Jasa Konsultasi Hukum Pekalongan",
    "Advokat Pekalongan",

    // SOLO
    "Pengacara Solo",
    "Kantor Hukum Solo",
    "Jasa Konsultasi Hukum Solo",
    "Advokat Solo",

    // SURAKARTA
    "Pengacara Surakarta",
    "Kantor Hukum Surakarta",
    "Jasa Konsultasi Hukum Surakarta",
    "Advokat Surakarta",

    // TEGAL
    "Pengacara Tegal",
    "Kantor Hukum Tegal",
    "Jasa Konsultasi Hukum Tegal",
    "Advokat Tegal",

    // SLEMAN
    "Pengacara Sleman",
    "Kantor Hukum Sleman",
    "Jasa Konsultasi Hukum Sleman",
    "Advokat Sleman",

    // YOGYAKARTA
    "Pengacara Yogyakarta",
    "Kantor Hukum Yogyakarta",
    "Jasa Konsultasi Hukum Yogyakarta",
    "Advokat Yogyakarta",

    // SURABAYA
    "Pengacara Surabaya",
    "Kantor Hukum Surabaya",
    "Jasa Konsultasi Hukum Surabaya",
    "Advokat Surabaya",

    // MAGELANG
    "Pengacara Magelang",
    "Kantor Hukum Magelang",
    "Jasa Konsultasi Hukum Magelang",
    "Advokat Magelang",

    // KLATEN
    "Pengacara Klaten",
    "Kantor Hukum Klaten",
    "Jasa Konsultasi Hukum Klaten",
    "Advokat Klaten",

    // BEKASI
    "Pengacara Bekasi",
    "Kantor Hukum Bekasi",
    "Jasa Konsultasi Hukum Bekasi",
    "Advokat Bekasi",

    // DEPOK
    "Pengacara Depok",
    "Kantor Hukum Depok",
    "Jasa Konsultasi Hukum Depok",
    "Advokat Depok",

    // BOGOR
    "Pengacara Bogor",
    "Kantor Hukum Bogor",
    "Jasa Konsultasi Hukum Bogor",
    "Advokat Bogor",

    // TANGERANG
    "Pengacara Tangerang",
    "Kantor Hukum Tangerang",
    "Jasa Konsultasi Hukum Tangerang",
    "Advokat Tangerang",

    // TANGERANG SELATAN
    "Pengacara Tangerang Selatan",
    "Kantor Hukum Tangerang Selatan",
    "Jasa Konsultasi Hukum Tangerang Selatan",
    "Advokat Tangerang Selatan",

    // JAKARTA UTARA
    "Pengacara Jakarta Utara",
    "Kantor Hukum Jakarta Utara",
    "Jasa Konsultasi Hukum Jakarta Utara",
    "Advokat Jakarta Utara",

    // JAKARTA TIMUR
    "Pengacara Jakarta Timur",
    "Kantor Hukum Jakarta Timur",
    "Jasa Konsultasi Hukum Jakarta Timur",
    "Advokat Jakarta Timur",

    // JAKARTA SELATAN
    "Pengacara Jakarta Selatan",
    "Kantor Hukum Jakarta Selatan",
    "Jasa Konsultasi Hukum Jakarta Selatan",
    "Advokat Jakarta Selatan",

    // JAKARTA BARAT
    "Pengacara Jakarta Barat",
    "Kantor Hukum Jakarta Barat",
    "Jasa Konsultasi Hukum Jakarta Barat",
    "Advokat Jakarta Barat",

    // JAKARTA PUSAT
    "Pengacara Jakarta Pusat",
    "Kantor Hukum Jakarta Pusat",
    "Jasa Konsultasi Hukum Jakarta Pusat",
    "Advokat Jakarta Pusat",

    // SERANG
    "Pengacara Serang",
    "Kantor Hukum Serang",
    "Jasa Konsultasi Hukum Serang",
    "Advokat Serang",

    // CILEGON
    "Pengacara Cilegon",
    "Kantor Hukum Cilegon",
    "Jasa Konsultasi Hukum Cilegon",
    "Advokat Cilegon",

    // BANTEN
    "Pengacara Banten",
    "Kantor Hukum Banten",
    "Jasa Konsultasi Hukum Banten",
    "Advokat Banten",

    // IDENTITAS KANTOR HUKUM
    "Solidarity Law Office",
    "Solidarity Law Office Indonesia",
    "Advokat dan Konsultan Hukum",
    "Jasa Pendampingan Hukum",
    "Jasa Bantuan Hukum",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
