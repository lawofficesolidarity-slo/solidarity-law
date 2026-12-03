
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const menuItems = [
  {
    number: "01",
    title: "Manajemen Artikel",
    description: "Tambah, edit, hapus, dan publikasikan artikel.",
    href: "/admin/articles",
  },
  {
    number: "02",
    title: "Kategori Artikel",
    description: "Kelola kategori dan pengelompokan artikel.",
    href: "/admin/categories",
  },
  {
    number: "03",
    title: "Media & Gambar",
    description: "Kelola gambar thumbnail dan media artikel.",
    href: "/admin/media",
  },
  {
    number: "04",
    title: "Pengaturan Akun",
    description: "Kelola informasi dan akses administrator.",
    href: "/admin/settings",
  },
  {
    number: "05",
    title: "Manajemen Pengguna",
    description: "Kelola akun Administrator dan Penulis.",
    href: "/admin/users",
  },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    totalResult,
    publishedResult,
    draftResult,
    usersResult,
    categoriesResult,
    recentResult,
  ] = await Promise.all([
    supabase
      .from("articles")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .eq("status", "published"),

    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .eq("status", "draft"),

    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("article_categories")
      .select("*", { count: "exact", head: true }),

    supabase
      .from("articles")
      .select("id, title, slug, status, created_at, category_id")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const recentArticles = recentResult.data ?? [];
  const categoryIds = [
    ...new Set(
      recentArticles
        .map((article) => article.category_id)
        .filter(Boolean)
    ),
  ];

  let categoryMap: Record<string, string> = {};

  if (categoryIds.length > 0) {
    const { data: categories } = await supabase
      .from("article_categories")
      .select("id, name")
      .in("id", categoryIds);

    categoryMap = Object.fromEntries(
      (categories ?? []).map((category) => [
        category.id,
        category.name,
      ])
    );
  }

  const statistics = [
    {
      label: "Total Artikel",
      value: totalResult.count,
      description: "Seluruh artikel dalam CMS",
      color: "text-[#252A30]",
    },
    {
      label: "Published",
      value: publishedResult.count,
      description: "Artikel yang telah diterbitkan",
      color: "text-green-700",
    },
    {
      label: "Draft",
      value: draftResult.count,
      description: "Artikel yang belum diterbitkan",
      color: "text-amber-700",
    },
    {
      label: "Total Pengguna",
      value: usersResult.count,
      description: "Administrator dan Penulis",
      color: "text-blue-700",
    },
    {
      label: "Kategori",
      value: categoriesResult.count,
      description: "Kategori artikel tersedia",
      color: "text-[#B20E03]",
    },
  ];

  const statisticsError =
    totalResult.error ||
    publishedResult.error ||
    draftResult.error ||
    usersResult.error ||
    categoriesResult.error;

  return (
    <main className="min-h-screen bg-[#F4F1EC] text-[#252A30]">
      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-[#E7E0D7] bg-white px-6 py-5 sm:px-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B20E03]">
            Administration
          </p>
          <h1 className="mt-1 text-xl font-bold sm:text-2xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-xs text-[#66615B]">
            Pusat pengelolaan dan pemantauan Content Management System.
          </p>
        </div>

        <div className="rounded-xl border border-[#E7E0D7] bg-white px-4 py-3 text-right">
          <p className="text-xs text-[#99918A]">Administrator</p>
          <p className="mt-1 text-sm font-bold">
            Admin Panel
          </p>
        </div>
      </header>

      <div className="p-6 sm:p-10">
        {/* WELCOME */}
        <section className="rounded-[2rem] bg-[#252A30] p-8 text-white shadow-lg sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D2B48C]">
            SOLIDARITY LAW OFFICE
          </p>

          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
            Selamat Datang di Admin Dashboard
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            Kelola publikasi, artikel hukum, kategori, dan media
            website Solidarity Law Office melalui satu halaman
            pengelolaan yang terintegrasi.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">
              Ringkasan CMS
            </h2>

            <p className="text-xs text-[#99918A]">
              Data terkini dari database
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {statistics.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E7E0D7] bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-medium text-[#66615B]">
                  {item.label}
                </p>

                <p className={`mt-3 text-3xl font-bold ${item.color}`}>
                  {statisticsError ? "—" : item.value ?? 0}
                </p>

                <p className="mt-2 text-xs text-[#66615B]">
                  {statisticsError
                    ? "Sebagian data gagal dimuat"
                    : item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RECENT ARTICLES */}
        <section className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B20E03]">
                Content Activity
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Artikel Terbaru
              </h2>

              <p className="mt-2 text-sm text-[#66615B]">
                Lima artikel terakhir yang ditambahkan ke CMS.
              </p>
            </div>

            <Link
              href="/admin/articles"
              className="rounded-lg bg-[#B20E03] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04]"
            >
              Lihat Semua Artikel →
            </Link>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E7E0D7] bg-white shadow-sm">
            {recentResult.error ? (
              <div className="p-8 text-center text-sm text-red-700">
                Gagal mengambil daftar artikel terbaru.
              </div>
            ) : recentArticles.length === 0 ? (
              <div className="p-8 text-center">
                <p className="font-semibold">
                  Belum ada artikel.
                </p>
                <p className="mt-2 text-sm text-[#66615B]">
                  Artikel yang dibuat akan muncul di bagian ini.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#E7E0D7]">
                {recentArticles.map((article) => (
                  <div
                    key={article.id}
                    className="flex flex-col justify-between gap-4 p-5 transition hover:bg-[#FAF8F5] sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/admin/articles/${article.id}/edit`}
                        className="font-semibold text-[#252A30] transition hover:text-[#B20E03]"
                      >
                        {article.title}
                      </Link>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#77716B]">
                        <span>
                          {categoryMap[article.category_id] ?? "Tanpa kategori"}
                        </span>

                        <span>•</span>

                        <span>
                          {formatDate(article.created_at)}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          article.status === "published"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {article.status === "published"
                          ? "Published"
                          : article.status === "draft"
                            ? "Draft"
                            : article.status}
                      </span>

                      <Link
                        href={`/admin/articles/${article.id}/edit`}
                        className="text-xs font-semibold text-[#B20E03] hover:underline"
                      >
                        Edit →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* MANAGEMENT MENU */}
        <section className="mt-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B20E03]">
              Content Management
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Pengelolaan Website
            </h2>

            <p className="mt-2 text-sm text-[#66615B]">
              Pilih menu pengelolaan yang ingin kamu gunakan.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {menuItems.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="block rounded-2xl border border-[#E7E0D7] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-sm font-bold text-[#B20E03]">
                  {item.number}
                </p>

                <h3 className="mt-4 text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#66615B]">
                  {item.description}
                </p>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#B20E03]">
                  Buka Pengelolaan →
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-14 border-t border-[#E7E0D7] pt-6">
          <p className="text-xs text-[#66615B]">
            © 2026 Solidarity Law Office. Admin Dashboard.
          </p>
        </footer>
      </div>
    </main>
  );
}
