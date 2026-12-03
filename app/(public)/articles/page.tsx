
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { createClient } from "@/lib/supabase/client";

type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  featured_image: string | null;
  published_at: string | null;
  created_at: string;
  article_categories: {
    name: string;
  } | null;
};

export default function ArticlesPage() {
  const { lang } = useLanguage();
  const isID = lang === "id";

  const supabase = useMemo(() => createClient(), []);

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadArticles() {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("articles")
        .select(`
          id,
          title,
          slug,
          excerpt,
          featured_image,
          published_at,
          created_at,
          article_categories(name)
        `)
        .eq("status", "published")
        .order("published_at", { ascending: false });

      if (error) {
        setError(error.message);
        setArticles([]);
      } else {
        setArticles((data || []) as unknown as Article[]);
      }

      setLoading(false);
    }

    loadArticles();
  }, [supabase]);

  function formatDate(date: string) {
    return new Intl.DateTimeFormat(isID ? "id-ID" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  }

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#B20E03]">
            SOLIDARITY LAW OFFICE
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-[#D2B48C]" />
            <div className="h-2 w-2 rounded-full bg-[#B20E03]" />
            <div className="h-px w-16 bg-[#D2B48C]" />
          </div>

          <h1 className="mt-7 text-3xl font-bold tracking-wide text-[#252A30] sm:text-5xl">
            {isID ? "ARTIKEL & WAWASAN HUKUM" : "LEGAL ARTICLES & INSIGHTS"}
          </h1>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B20E03]" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#66615B]">
            {isID
              ? "Temukan berbagai informasi, wawasan, dan edukasi hukum dari Solidarity Law Office."
              : "Discover legal information, insights, and educational articles from Solidarity Law Office."}
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="rounded-xl border border-[#E7E0D7] bg-white px-6 py-16 text-center">
            <p className="text-sm text-[#66615B]">
              {isID ? "Memuat artikel..." : "Loading articles..."}
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white px-6 py-10 text-center">
            <p className="text-sm text-red-700">
              {isID
                ? "Terjadi kesalahan saat mengambil artikel."
                : "An error occurred while loading articles."}
            </p>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && articles.length === 0 && (
          <div className="rounded-xl border border-[#E7E0D7] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4F1EC] text-[#B20E03]">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 4h8l4 4v12H4V4h4Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 4v4h4M8 12h8M8 16h8"
                />
              </svg>
            </div>

            <h2 className="mt-6 text-xl font-bold text-[#252A30]">
              {isID ? "Belum Ada Artikel" : "No Articles Yet"}
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#66615B]">
              {isID
                ? "Artikel dan informasi hukum akan ditampilkan di halaman ini setelah dipublikasikan."
                : "Legal articles and information will appear here once published."}
            </p>
          </div>
        )}

        {/* ARTICLE LIST */}
        {!loading && !error && articles.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group overflow-hidden rounded-xl border border-[#E7E0D7] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Link href={`/articles/${article.slug}`}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E7E0D7]">
                    {article.featured_image ? (
                      <img
                        src={article.featured_image}
                        alt={article.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="text-sm font-semibold uppercase tracking-widest text-[#99918A]">
                          Solidarity Law Office
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      {article.article_categories?.name && (
                        <span className="rounded-full bg-[#F4F1EC] px-3 py-1 text-xs font-semibold text-[#B20E03]">
                          {article.article_categories.name}
                        </span>
                      )}

                      <span className="text-xs text-[#99918A]">
                        {formatDate(
                          article.published_at || article.created_at
                        )}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold leading-7 text-[#252A30] transition group-hover:text-[#B20E03]">
                      {article.title}
                    </h2>

                    {article.excerpt && (
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#66615B]">
                        {article.excerpt}
                      </p>
                    )}

                    <div className="mt-6 flex items-center text-sm font-semibold text-[#B20E03]">
                      {isID ? "Baca Selengkapnya" : "Read More"}
                      <span className="ml-2 transition group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
