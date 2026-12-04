
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const BASE_URL = "https://www.solidaritylawoffice.com";

const regions: Record<
  string,
  {
    name: string;
    description: string;
    introduction: string;
  }
> = {
  semarang: {
    name: "Semarang",
    description:
      "Layanan pengacara, advokat, konsultasi hukum, dan pendampingan hukum bagi masyarakat serta pelaku usaha di Kota Semarang.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi dan pendampingan hukum bagi masyarakat, individu, maupun pelaku usaha di Kota Semarang. Kami membantu klien memahami hak dan kewajiban hukum, menilai risiko, serta menentukan langkah penyelesaian yang sesuai dengan permasalahan yang dihadapi.",
  },

  "kabupaten-semarang": {
    name: "Kabupaten Semarang",
    description:
      "Layanan advokat, konsultasi hukum, dan pendampingan perkara bagi masyarakat serta pelaku usaha di Kabupaten Semarang.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi dan pendampingan hukum bagi masyarakat dan pelaku usaha di wilayah Kabupaten Semarang. Konsultasi dapat mencakup persoalan hukum keluarga, perdata, pidana, pertanahan, maupun kegiatan usaha, dengan penanganan yang disesuaikan berdasarkan kebutuhan setiap klien.",
  },

  kendal: {
    name: "Kendal",
    description:
      "Layanan pengacara dan konsultan hukum untuk masyarakat serta pelaku usaha di Kabupaten Kendal.",
    introduction:
      "Bagi masyarakat dan pelaku usaha di Kabupaten Kendal, Solidarity Law Office menyediakan konsultasi serta pendampingan dalam menghadapi persoalan hukum. Kami membantu mengidentifikasi permasalahan, menjelaskan pilihan penyelesaian, dan memberikan pendampingan sesuai ruang lingkup perkara.",
  },

  demak: {
    name: "Demak",
    description:
      "Jasa advokat, konsultasi hukum, dan pendampingan hukum untuk masyarakat di Kabupaten Demak.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi hukum bagi masyarakat dan pelaku usaha di Kabupaten Demak. Permasalahan yang dikonsultasikan dapat berkaitan dengan hubungan keperdataan, sengketa tanah, persoalan pidana, maupun kegiatan bisnis. Setiap persoalan perlu ditelaah berdasarkan fakta dan dokumen yang tersedia.",
  },

  kudus: {
    name: "Kudus",
    description:
      "Layanan pengacara, konsultasi hukum, dan pendampingan sengketa bagi masyarakat serta pelaku usaha di Kudus.",
    introduction:
      "Solidarity Law Office melayani konsultasi dan pendampingan hukum bagi individu maupun pelaku usaha di Kabupaten Kudus. Bagi pelaku usaha, kepastian hukum dalam hubungan kerja sama, kontrak, dan transaksi bisnis merupakan hal penting. Kami membantu klien memahami aspek hukum serta pilihan penyelesaian yang dapat ditempuh.",
  },

  jepara: {
    name: "Jepara",
    description:
      "Layanan advokat dan konsultasi hukum untuk masyarakat, pemilik usaha, serta pelaku industri di Jepara.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di Kabupaten Jepara. Persoalan hukum dapat muncul dalam hubungan bisnis, kegiatan produksi dan perdagangan, kepemilikan aset, maupun hubungan keperdataan lainnya. Penanganan dilakukan dengan memperhatikan karakter dan kebutuhan setiap perkara.",
  },

  pati: {
    name: "Pati",
    description:
      "Jasa pengacara dan konsultan hukum untuk konsultasi serta pendampingan perkara di Kabupaten Pati.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi hukum kepada masyarakat dan pelaku usaha di Kabupaten Pati. Kami membantu klien memahami persoalan hukum, memeriksa dokumen yang berkaitan dengan perkara, serta mempertimbangkan penyelesaian melalui jalur nonlitigasi maupun litigasi sesuai ketentuan hukum.",
  },

  batang: {
    name: "Batang",
    description:
      "Layanan advokat, konsultasi hukum, dan pendampingan perkara untuk masyarakat serta perusahaan di Batang.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi dan pendampingan hukum bagi masyarakat maupun pelaku usaha di Kabupaten Batang. Permasalahan hukum yang berkaitan dengan kegiatan usaha, kontrak, pertanahan, maupun sengketa antar pihak perlu ditangani dengan analisis yang cermat agar langkah penyelesaiannya memiliki dasar hukum yang tepat.",
  },

  pekalongan: {
    name: "Pekalongan",
    description:
      "Layanan pengacara dan konsultasi hukum bagi masyarakat serta pelaku usaha di Kota Pekalongan.",
    introduction:
      "Solidarity Law Office melayani konsultasi hukum bagi masyarakat dan pelaku usaha di Kota Pekalongan. Kami membantu dalam memahami permasalahan hukum perdata, pidana, hubungan bisnis, dan persoalan hukum lainnya. Konsultasi dilakukan untuk mengidentifikasi pokok permasalahan dan menentukan langkah hukum yang relevan.",
  },

  "kabupaten-pekalongan": {
    name: "Kabupaten Pekalongan",
    description:
      "Layanan advokat, konsultasi hukum, dan pendampingan hukum untuk masyarakat di Kabupaten Pekalongan.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di Kabupaten Pekalongan. Setiap persoalan hukum, termasuk sengketa perjanjian, persoalan kepemilikan tanah, maupun hubungan usaha, memerlukan pemeriksaan fakta dan dokumen sebelum menentukan strategi penyelesaian.",
  },

  surakarta: {
    name: "Surakarta (Solo)",
    description:
      "Jasa pengacara, advokat, dan konsultasi hukum bagi masyarakat serta pelaku usaha di Surakarta atau Solo.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi dan pendampingan hukum bagi masyarakat dan pelaku usaha di Surakarta atau Solo. Kami membantu klien dalam memahami persoalan hukum, menyusun langkah penyelesaian sengketa, serta mempertimbangkan kepentingan hukum klien berdasarkan ketentuan peraturan perundang-undangan.",
  },

  tegal: {
    name: "Tegal",
    description:
      "Layanan pengacara dan konsultan hukum untuk konsultasi serta pendampingan perkara di Kota Tegal.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi individu maupun pelaku usaha di Kota Tegal. Layanan dapat mencakup persoalan perjanjian, sengketa perdata, perkara pidana, dan kebutuhan hukum perusahaan. Penanganan perkara disesuaikan dengan fakta, bukti, serta tujuan hukum klien.",
  },

  sleman: {
    name: "Sleman",
    description:
      "Layanan advokat dan konsultasi hukum bagi masyarakat serta pelaku usaha di Kabupaten Sleman, Yogyakarta.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi dan pendampingan hukum bagi masyarakat dan pelaku usaha di Kabupaten Sleman. Kami membantu klien memahami permasalahan hukum yang berkaitan dengan hubungan keperdataan, kegiatan usaha, pertanahan, maupun sengketa lainnya melalui penelaahan terhadap fakta dan dokumen perkara.",
  },

  yogyakarta: {
    name: "Yogyakarta",
    description:
      "Jasa pengacara, advokat, konsultasi hukum, dan pendampingan perkara di Kota Yogyakarta.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi dan pendampingan hukum bagi masyarakat, individu, maupun pelaku usaha di Kota Yogyakarta. Kami membantu menguraikan persoalan hukum, memberikan penjelasan mengenai hak dan kewajiban para pihak, serta mempertimbangkan pilihan penyelesaian berdasarkan ketentuan hukum yang berlaku.",
  },

  surabaya: {
    name: "Surabaya",
    description:
      "Layanan pengacara dan konsultan hukum untuk masyarakat, individu, serta perusahaan di Surabaya.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi dan pendampingan hukum bagi masyarakat maupun pelaku usaha di Kota Surabaya. Dalam kegiatan bisnis dan hubungan komersial, pemahaman terhadap kontrak, kewajiban para pihak, serta mekanisme penyelesaian sengketa sangat penting. Kami membantu klien menelaah persoalan tersebut berdasarkan dokumen dan fakta yang tersedia.",
  },

  magelang: {
    name: "Magelang",
    description:
      "Layanan advokat, pengacara, dan konsultasi hukum bagi masyarakat serta pelaku usaha di Magelang.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi hukum bagi masyarakat dan pelaku usaha di wilayah Magelang. Konsultasi dapat berkaitan dengan permasalahan perdata, pidana, pertanahan, maupun kegiatan usaha. Setiap persoalan akan ditelaah untuk membantu klien memahami posisi hukum dan pilihan langkah penyelesaian.",
  },

  klaten: {
    name: "Klaten",
    description:
      "Layanan pengacara dan konsultasi hukum untuk masyarakat serta pelaku usaha di Kabupaten Klaten.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi masyarakat di Kabupaten Klaten. Kami membantu klien dalam menghadapi persoalan hukum, termasuk sengketa perdata, perjanjian, pertanahan, dan permasalahan usaha. Pemeriksaan terhadap kronologi serta dokumen menjadi bagian penting dalam menentukan langkah penanganan.",
  },

  bekasi: {
    name: "Bekasi",
    description:
      "Jasa advokat, pengacara, konsultasi hukum, dan pendampingan hukum bagi masyarakat serta perusahaan di Bekasi.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di wilayah Bekasi. Kebutuhan hukum dapat berkaitan dengan aktivitas perusahaan, hubungan kerja sama, perjanjian komersial, sengketa perdata, maupun persoalan pidana. Kami membantu klien memahami aspek hukum dan mempertimbangkan langkah penyelesaian yang tepat.",
  },

  depok: {
    name: "Depok",
    description:
      "Layanan pengacara dan konsultan hukum untuk masyarakat serta pelaku usaha di Kota Depok.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi hukum bagi individu, keluarga, dan pelaku usaha di Kota Depok. Permasalahan hukum dapat meliputi sengketa perdata, hubungan keluarga, pertanahan, maupun kegiatan bisnis. Kami membantu klien memahami hak dan kewajibannya serta menilai langkah hukum yang dapat dilakukan.",
  },

  bogor: {
    name: "Bogor",
    description:
      "Jasa pengacara, advokat, dan konsultasi hukum untuk masyarakat serta perusahaan di Bogor.",
    introduction:
      "Solidarity Law Office melayani konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di wilayah Bogor. Kami membantu menelaah persoalan hukum yang berkaitan dengan kepemilikan aset, pertanahan, perjanjian, sengketa bisnis, maupun permasalahan hukum lainnya dengan memperhatikan fakta dan bukti yang tersedia.",
  },

  tangerang: {
    name: "Tangerang",
    description:
      "Layanan advokat dan konsultasi hukum bagi masyarakat serta pelaku usaha di Kota dan Kabupaten Tangerang.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di wilayah Tangerang. Kebutuhan layanan hukum dapat berkaitan dengan kontrak komersial, pendirian dan pengelolaan perusahaan, sengketa perdata, maupun persoalan pidana. Ruang lingkup pendampingan ditentukan berdasarkan kebutuhan dan karakter perkara.",
  },

  "tangerang-selatan": {
    name: "Tangerang Selatan",
    description:
      "Layanan pengacara, advokat, dan konsultasi hukum untuk masyarakat serta perusahaan di Tangerang Selatan.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi hukum bagi individu, keluarga, dan pelaku usaha di Kota Tangerang Selatan. Kami membantu klien menelaah permasalahan hukum yang berkaitan dengan transaksi, perjanjian, kepemilikan properti, sengketa bisnis, serta kebutuhan hukum lainnya.",
  },

  "jakarta-utara": {
    name: "Jakarta Utara",
    description:
      "Jasa pengacara dan konsultasi hukum bagi masyarakat serta pelaku usaha di Jakarta Utara.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di Jakarta Utara. Permasalahan hukum dalam kegiatan perdagangan, hubungan bisnis, kontrak, kepemilikan aset, maupun sengketa antar pihak perlu dianalisis secara menyeluruh agar penyelesaian yang dipilih sesuai dengan ketentuan hukum.",
  },

  "jakarta-timur": {
    name: "Jakarta Timur",
    description:
      "Layanan advokat, pengacara, dan konsultasi hukum untuk masyarakat serta perusahaan di Jakarta Timur.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi hukum bagi individu maupun pelaku usaha di Jakarta Timur. Kami membantu klien memahami permasalahan hukum, menelaah dokumen, dan mempertimbangkan penyelesaian sengketa melalui jalur yang sesuai, baik melalui musyawarah, negosiasi, maupun proses peradilan.",
  },

  "jakarta-selatan": {
    name: "Jakarta Selatan",
    description:
      "Layanan pengacara dan konsultan hukum untuk individu, perusahaan, serta pelaku usaha di Jakarta Selatan.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi individu, perusahaan, dan pelaku usaha di Jakarta Selatan. Kebutuhan hukum dapat berkaitan dengan transaksi bisnis, penyusunan kontrak, persoalan perusahaan, sengketa perdata, maupun perkara pidana. Setiap konsultasi diarahkan untuk mengidentifikasi risiko dan pilihan langkah hukum.",
  },

  "jakarta-barat": {
    name: "Jakarta Barat",
    description:
      "Jasa advokat dan konsultasi hukum untuk masyarakat serta pelaku usaha di Jakarta Barat.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi hukum bagi masyarakat dan pelaku usaha di Jakarta Barat. Kami membantu klien menelaah persoalan hukum yang muncul dalam hubungan perdata, kegiatan perdagangan, kerja sama bisnis, maupun kepemilikan aset. Penanganan disesuaikan dengan kebutuhan dan bukti yang tersedia.",
  },

  "jakarta-pusat": {
    name: "Jakarta Pusat",
    description:
      "Layanan pengacara, advokat, dan konsultasi hukum untuk masyarakat serta perusahaan di Jakarta Pusat.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi individu maupun pelaku usaha di Jakarta Pusat. Kami membantu klien memahami aspek hukum dari hubungan kontraktual, kegiatan perusahaan, sengketa perdata, dan permasalahan hukum lainnya dengan mempertimbangkan kepentingan serta posisi hukum setiap pihak.",
  },

  serang: {
    name: "Serang",
    description:
      "Layanan advokat, pengacara, dan konsultasi hukum bagi masyarakat serta pelaku usaha di Serang.",
    introduction:
      "Solidarity Law Office memberikan layanan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di wilayah Serang. Persoalan hukum dapat berkaitan dengan kegiatan usaha, hubungan perjanjian, pertanahan, sengketa perdata, maupun perkara pidana. Kami membantu klien memahami permasalahan dan pilihan penyelesaian yang tersedia.",
  },

  cilegon: {
    name: "Cilegon",
    description:
      "Jasa pengacara dan konsultan hukum untuk masyarakat serta perusahaan di Kota Cilegon.",
    introduction:
      "Solidarity Law Office menyediakan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di Kota Cilegon. Kegiatan usaha dan hubungan komersial memerlukan kepastian hukum, khususnya dalam penyusunan kontrak, pelaksanaan kewajiban, serta penyelesaian sengketa. Kami membantu klien menelaah persoalan tersebut berdasarkan dokumen dan fakta yang relevan.",
  },

  banten: {
    name: "Banten",
    description:
      "Layanan advokat, konsultasi hukum, dan pendampingan perkara bagi masyarakat serta pelaku usaha di Provinsi Banten.",
    introduction:
      "Solidarity Law Office menyediakan layanan konsultasi dan pendampingan hukum bagi masyarakat serta pelaku usaha di berbagai wilayah Provinsi Banten. Konsultasi dapat berkaitan dengan hukum perdata, pidana, pertanahan, maupun bisnis dan perusahaan. Ketersediaan pendampingan ditentukan berdasarkan kebutuhan, lokasi, serta ruang lingkup perkara.",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(regions).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const region = regions[slug];

  if (!region) {
    return {
      title: "Wilayah Layanan | Solidarity Law Office",
    };
  }

  return {
    title: `Pengacara dan Konsultan Hukum ${region.name} | Solidarity Law Office`,
    description: region.description,
    alternates: {
      canonical: `${BASE_URL}/wilayah-layanan/${slug}`,
    },
    openGraph: {
      title: `Pengacara dan Konsultan Hukum ${region.name}`,
      description: region.description,
      url: `${BASE_URL}/wilayah-layanan/${slug}`,
      siteName: "Solidarity Law Office",
      type: "website",
    },
  };
}

export default async function RegionPage({ params }: Props) {
  const { slug } = await params;
  const region = regions[slug];

  if (!region) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F4F1EC]">
      <section className="bg-[#252A30] px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#D2B48C]">
            Solidarity Law Office
          </p>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight md:text-5xl">
            Pengacara dan Konsultan Hukum di {region.name}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-gray-300">
            Layanan konsultasi, bantuan, dan pendampingan hukum
            bagi individu maupun pelaku usaha.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-2xl font-bold text-[#252A30]">
            Layanan Hukum untuk Wilayah {region.name}
          </h2>

          <p className="text-base leading-8 text-[#55504A]">
            {region.introduction}
          </p>

          <h2 className="mb-6 mt-12 text-2xl font-bold text-[#252A30]">
            Bidang Layanan Hukum
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Hukum Perdata",
                description:
                  "Konsultasi dan pendampingan dalam permasalahan perdata, perjanjian, wanprestasi, dan perbuatan melawan hukum.",
              },
              {
                title: "Hukum Pidana",
                description:
                  "Pendampingan dan konsultasi hukum dalam proses penanganan perkara pidana sesuai ketentuan peraturan perundang-undangan.",
              },
              {
                title: "Hukum Bisnis dan Perusahaan",
                description:
                  "Konsultasi hukum perusahaan, penyusunan dokumen hukum, kontrak komersial, dan penyelesaian sengketa bisnis.",
              },
              {
                title: "Pertanahan dan Properti",
                description:
                  "Konsultasi dan pendampingan terkait permasalahan pertanahan, kepemilikan, serta sengketa properti.",
              },
            ].map((service) => (
              <article
                key={service.title}
                className="rounded-xl border border-[#E7E0D7] bg-white p-6"
              >
                <h3 className="mb-3 text-lg font-bold text-[#850B04]">
                  {service.title}
                </h3>
                <p className="leading-7 text-[#66615B]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-white p-8">
            <h2 className="text-2xl font-bold text-[#252A30]">
              Konsultasikan Permasalahan Hukum Anda
            </h2>

            <p className="mt-4 leading-8 text-[#66615B]">
              Untuk memperoleh informasi lebih lanjut mengenai
              layanan hukum Solidarity Law Office, silakan
              menghubungi kami melalui halaman kontak.
            </p>

            <a
              href="/contact"
              className="mt-6 inline-flex rounded-lg bg-[#B20E03] px-7 py-3 font-semibold text-white transition hover:bg-[#850B04]"
            >
              Hubungi Kami
            </a>
          </div>

          <p className="mt-8 text-sm leading-7 text-[#77716A]">
            Informasi wilayah layanan ini tidak menyatakan bahwa
            Solidarity Law Office memiliki kantor cabang di setiap
            wilayah yang disebutkan. Ketersediaan layanan dan
            pendampingan akan disesuaikan dengan kebutuhan serta
            ruang lingkup perkara.
          </p>
        </div>
      </section>
    </main>
  );
}
