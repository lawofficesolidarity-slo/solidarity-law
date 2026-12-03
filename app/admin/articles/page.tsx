
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SubmitForReviewButton from "@/components/admin/SubmitForReviewButton";

type Article = {
  id: string;
  title: string;
  slug: string;
  status: string;
  created_at: string;
  updated_at: string;
  author_id: string | null;
  category_id: string | null;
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

export default async function ArticlesPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/admin/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (profileError || !profile) {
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

  const isAdmin = profile.role === "admin";
  const isWriter = profile.role === "writer";

  if (!isAdmin && !isWriter) {
    redirect("/admin/login");
  }

  let articlesQuery = supabase
    .from("articles")
    .select(
      "id, title, slug, status, created_at, updated_at, author_id, category_id"
    )
    .order("created_at", { ascending: false });

  // Writer hanya dapat melihat artikel Draft miliknya sendiri.
  if (isWriter) {
    articlesQuery = articlesQuery
      .eq("author_id", user.id)
      .eq("status", "draft");
  }

  const { data, error } = await articlesQuery;

  const articles = (data ?? []) as Article[];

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
                Manajemen Artikel
              </h1>

              <p className="mt-2 text-sm text-[#66615B]">
                {isAdmin
                  ? "Kelola seluruh artikel dalam Content Management System."
                  : "Kelola artikel Draft yang Anda buat sendiri."}
              </p>
            </div>

            <div className="rounded-lg border border-[#E7E0D7] bg-white px-5 py-3">
              <p className="text-xs text-[#99918A]">
                {isAdmin ? "Administrator" : "Penulis"}
              </p>

              <p className="mt-1 text-sm font-semibold text-[#252A30]">
                {profile.full_name || user.email}
              </p>
            </div>
          </div>
        </header>

        <section className="rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#252A30]">
                Daftar Artikel
              </h2>

              <p className="mt-1 text-sm text-[#66615B]">
                {articles.length} artikel ditemukan
              </p>
            </div>

            <Link
              href="/admin/articles/new"
              className="inline-flex items-center justify-center rounded-md bg-[#B20E03] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04]"
            >
              + Buat Artikel
            </Link>
          </div>

          {error ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">
              Gagal mengambil daftar artikel. Silakan muat ulang halaman.
            </div>
          ) : articles.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E7E0D7] p-10 text-center">
              <h3 className="font-semibold text-[#252A30]">
                Belum ada artikel
              </h3>

              <p className="mt-2 text-sm text-[#66615B]">
                {isAdmin
                  ? "Artikel yang dibuat akan muncul di halaman ini."
                  : "Anda belum memiliki artikel Draft."}
              </p>

              <Link
                href="/admin/articles/new"
                className="mt-5 inline-flex rounded-md bg-[#B20E03] px-5 py-3 text-sm font-semibold text-white hover:bg-[#850B04]"
              >
                Buat Artikel Baru
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead>
                  <tr className="border-b border-[#E7E0D7] text-xs uppercase tracking-wide text-[#66615B]">
                    <th className="px-3 py-4">Judul Artikel</th>
                    {isAdmin && (
                      <th className="px-3 py-4">Penulis</th>
                    )}
                    <th className="px-3 py-4">Status</th>
                    <th className="px-3 py-4">Tanggal Dibuat</th>
                    <th className="px-3 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {articles.map((article) => (
                    <tr
                      key={article.id}
                      className="border-b border-[#E7E0D7] last:border-0"
                    >
                      <td className="px-3 py-4">
                        <p className="max-w-sm font-semibold text-[#252A30]">
                          {article.title}
                        </p>

                        <p className="mt-1 text-xs text-[#99918A]">
                          /{article.slug}
                        </p>
                      </td>

                      {isAdmin && (
                        <td className="px-3 py-4 text-sm text-[#66615B]">
                          {article.author_id === user.id
                            ? "Anda"
                            : article.author_id || "Tidak diketahui"}
                        </td>
                      )}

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
                        <div className="flex flex-col items-start gap-2">
                          {(isAdmin || article.status === "draft") && (
                            <Link
                              href={`/admin/articles/${article.id}/edit`}
                              className="text-xs font-semibold text-[#B20E03] hover:underline"
                            >
                              {isAdmin ? "Lihat / Edit" : "Edit Draft"}
                            </Link>
                          )}

                          {isWriter && article.status === "draft" && (
                            <SubmitForReviewButton articleId={article.id} />
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
