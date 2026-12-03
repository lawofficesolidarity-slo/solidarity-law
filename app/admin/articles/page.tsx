
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Article = {
  id: string;
  title: string;
  status: string;
  created_at: string;
  author_id: string | null;
};

type Profile = {
  id: string;
  full_name: string | null;
  role: string;
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function statusLabel(status: string) {
  if (status === "published") return "Published";
  if (status === "pending_review") return "Menunggu Review";
  return "Draft";
}

function statusStyle(status: string) {
  if (status === "published") {
    return "bg-green-100 text-green-700";
  }

  if (status === "pending_review") {
    return "bg-blue-100 text-blue-700";
  }

  return "bg-yellow-100 text-yellow-700";
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/admin/login");
  }

  const { data: currentProfile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (profileError || !currentProfile) {
    return (
      <main className="min-h-screen bg-[#F4F1EC] p-6">
        <div className="mx-auto max-w-6xl rounded-xl bg-white p-8">
          <p className="text-sm text-red-700">
            Gagal mengambil data profil. Silakan hubungi Administrator.
          </p>
        </div>
      </main>
    );
  }

  if (currentProfile.role !== "admin") {
    redirect("/admin/articles");
  }

  const [
    totalArticlesResult,
    publishedResult,
    pendingResult,
    draftResult,
    totalUsersResult,
    totalCategoriesResult,
    recentArticlesResult,
  ] = await Promise.all([
    supabase.from("articles").select("*", { count: "exact", head: true }),
    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending_review"),
    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .eq("status", "draft"),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase
      .from("article_categories")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("articles")
      .select("id, title, status, created_at, author_id")
      .order("created_at", { ascending: false })
      .limit(6),
  ]);

  const dataErrors = [
    totalArticlesResult.error,
    publishedResult.error,
    pendingResult.error,
    draftResult.error,
    totalUsersResult.error,
    totalCategoriesResult.error,
    recentArticlesResult.error,
  ].filter(Boolean);

  const recentArticles = (recentArticlesResult.data || []) as Article[];

  const authorIds = [
    ...new Set(
      recentArticles
        .map((article) => article.author_id)
        .filter((id): id is string => Boolean(id))
    ),
  ];

  let profiles: Profile[] = [];

  if (authorIds.length > 0) {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("id, full_name, role")
      .in("id", authorIds);

    profiles = (profileData || []) as Profile[];
  }

  const authorName = (authorId: string | null) => {
    if (!authorId) return "Tidak diketahui";

    const profile = profiles.find((item) => item.id === authorId);

    return profile?.full_name || "Pengguna";
  };

  const cards = [
    {
      title: "Total Artikel",
      value: totalArticlesResult.count ?? 0,
      description: "Seluruh artikel dalam CMS",
      color: "text-[#252A30]",
      icon: "▤",
    },
    {
      title: "Published",
      value: publishedResult.count ?? 0,
      description: "Artikel yang telah diterbitkan",
      color: "text-green-700",
      icon: "✓",
    },
    {
      title: "Menunggu Review",
      value: pendingResult.count ?? 0,
      description: "Artikel yang perlu diperiksa",
      color: "text-blue-700",
      icon: "◷",
    },
    {
      title: "Draft",
      value: draftResult.count ?? 0,
      description: "Artikel yang belum diterbitkan",
      color: "text-yellow-700",
      icon: "✎",
    },
    {
      title: "Total Pengguna",
      value: totalUsersResult.count ?? 0,
      description: "Administrator dan Penulis",
      color: "text-[#252A30]",
      icon: "♙",
    },
    {
      title: "Kategori",
      value: totalCategoriesResult.count ?? 0,
      description: "Kategori artikel tersedia",
      color: "text-[#252A30]",
      icon: "▦",
    },
  ];

  const menus = [
    {
      title: "Manajemen Artikel",
      description: "Kelola, periksa, edit, dan terbitkan artikel.",
      href: "/admin/articles",
      icon: "▤",
    },
    {
      title: "Manajemen Kategori",
      description: "Atur kategori dan pengelompokan artikel.",
      href: "/admin/categories",
      icon: "▦",
    },
    {
      title: "Manajemen Media",
      description: "Kelola gambar dan media artikel.",
      href: "/admin/media",
      icon: "▧",
    },
    {
      title: "Manajemen Akun",
      description: "Kelola akun Administrator dan Penulis.",
      href: "/admin/users",
      icon: "♙",
    },
    {
      title: "Pengaturan",
      description: "Pengaturan akun dan keamanan.",
      href: "/admin/settings",
      icon: "⚙",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-bold text-[#252A30]">
                Dashboard Administrator
              </h1>

              <p className="mt-2 text-sm text-[#66615B]">
                Pusat pengelolaan dan pemantauan Content Management System.
              </p>
            </div>

            <div className="rounded-lg border border-[#E7E0D7] bg-white px-5 py-3">
              <p className="text-xs text-[#99918A]">
                Administrator
              </p>
              <p className="mt-1 text-sm font-semibold text-[#252A30]">
                {currentProfile.full_name || user.email}
              </p>
            </div>
          </div>
        </header>

        {dataErrors.length > 0 && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Sebagian data dashboard gagal dimuat. Silakan muat ulang halaman
            atau periksa konfigurasi database.
          </div>
        )}

        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#252A30]">
              Ringkasan CMS
            </h2>

            <span className="text-xs text-[#99918A]">
              Data terkini dari database
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-[#E7E0D7] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-[#66615B]">
                    {card.title}
                  </p>

                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F1EC] text-lg text-[#B20E03]">
                    {card.icon}
                  </span>
                </div>

                <p className={`mt-4 text-3xl font-bold ${card.color}`}>
                  {card.value}
                </p>

                <p className="mt-2 text-xs text-[#99918A]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-bold text-blue-900">
                Artikel Menunggu Pemeriksaan
              </p>

              <p className="mt-1 text-sm text-blue-800">
                Terdapat {pendingResult.count ?? 0} artikel yang menunggu
                review Administrator.
              </p>
            </div>

            <Link
              href="/admin/articles?status=pending_review"
              className="inline-flex items-center justify-center rounded-md bg-[#B20E03] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04]"
            >
              Periksa Artikel →
            </Link>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-[#252A30]">
            Akses Cepat
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                className="group rounded-xl border border-[#E7E0D7] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#B20E03]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4F1EC] text-xl text-[#B20E03] transition group-hover:bg-[#B20E03] group-hover:text-white">
                  {menu.icon}
                </div>

                <h3 className="font-bold text-[#252A30]">
                  {menu.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#66615B]">
                  {menu.description}
                </p>

                <p className="mt-4 text-xs font-bold text-[#B20E03]">
                  Buka Menu →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#252A30]">
                Artikel Terbaru
              </h2>

              <p className="mt-1 text-sm text-[#66615B]">
                Enam artikel terakhir yang masuk ke CMS.
              </p>
            </div>

            <Link
              href="/admin/articles"
              className="text-sm font-semibold text-[#B20E03] hover:underline"
            >
              Lihat Semua Artikel →
            </Link>
          </div>

          {recentArticles.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E7E0D7] p-10 text-center">
              <p className="text-sm text-[#66615B]">
                Belum ada artikel yang tersedia.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-b border-[#E7E0D7] text-xs uppercase tracking-wide text-[#66615B]">
                    <th className="px-3 py-4">Judul Artikel</th>
                    <th className="px-3 py-4">Penulis</th>
                    <th className="px-3 py-4">Status</th>
                    <th className="px-3 py-4">Tanggal</th>
                    <th className="px-3 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {recentArticles.map((article) => (
                    <tr
                      key={article.id}
                      className="border-b border-[#E7E0D7] last:border-0"
                    >
                      <td className="px-3 py-4">
                        <p className="max-w-xs font-semibold text-[#252A30]">
                          {article.title}
                        </p>
                      </td>

                      <td className="px-3 py-4 text-sm text-[#66615B]">
                        {authorName(article.author_id)}
                      </td>

                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(article.status)}`}
                        >
                          {statusLabel(article.status)}
                        </span>
                      </td>

                      <td className="px-3 py-4 text-sm text-[#66615B]">
                        {formatDate(article.created_at)}
                      </td>

                      <td className="px-3 py-4">
                        <Link
                          href={`/admin/articles/${article.id}/edit`}
                          className="text-xs font-semibold text-[#B20E03] hover:underline"
                        >
                          {article.status === "pending_review"
                            ? "Review Artikel"
                            : "Lihat / Edit"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="mt-10 border-t border-[#D2B48C] pt-6 text-center">
          <p className="text-sm font-bold text-[#252A30]">
            SOLIDARITY LAW OFFICE
          </p>

          <p className="mt-2 text-xs text-[#99918A]">
            Content Management System · Administrator Panel
          </p>
        </footer>
      </div>
    </main>
  );
}
