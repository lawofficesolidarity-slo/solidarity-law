
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import RichTextEditor from "@/components/admin/RichTextEditor";

type Category = {
  id: string;
  name: string;
};

type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  category_id: string | null;
  status: string;
  published_at: string | null;
  author_id: string | null;
  meta_title: string | null;
  meta_description: string | null;
  og_image: string | null;
};

export default function EditArticlePage() {
  const params = useParams<{ id: string }>();
  const articleId = params.id;

  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");

  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState("draft");

  const [featuredImage, setFeaturedImage] = useState<string | null>(null);
  const [newImage, setNewImage] = useState<File | null>(null);

  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [ogImage, setOgImage] = useState("");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setMessage("");

      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
        }

        setUserId(user.id);

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

        if (profileError || !profile) {
          throw new Error("Profil pengguna tidak ditemukan.");
        }

        if (!["admin", "writer"].includes(profile.role)) {
          throw new Error("Anda tidak memiliki hak akses.");
        }

        setRole(profile.role);

        const [articleResult, categoryResult] = await Promise.all([
          supabase
            .from("articles")
            .select(
              "id, title, slug, excerpt, content, featured_image, category_id, status, published_at, author_id, meta_title, meta_description, og_image"
            )
            .eq("id", articleId)
            .single(),

          supabase
            .from("article_categories")
            .select("id, name")
            .order("name"),
        ]);

        if (articleResult.error || !articleResult.data) {
          throw new Error(
            "Artikel tidak ditemukan atau Anda tidak memiliki akses."
          );
        }

        if (categoryResult.error) {
          throw new Error(
            "Gagal mengambil kategori: " + categoryResult.error.message
          );
        }

        const article = articleResult.data as Article;

        // Penulis hanya boleh mengedit artikel miliknya yang masih Draft.
        if (profile.role === "writer") {
          if (article.author_id !== user.id) {
            throw new Error("Anda tidak diperbolehkan mengedit artikel ini.");
          }

          if (article.status !== "draft") {
            throw new Error(
              "Penulis hanya diperbolehkan mengedit artikel miliknya yang berstatus Draft."
            );
          }
        }

        setTitle(article.title);
        setSlug(article.slug);
        setExcerpt(article.excerpt || "");
        setContent(article.content || "");
        setCategoryId(article.category_id || "");
        setStatus(article.status);
        setFeaturedImage(article.featured_image);

        setMetaTitle(article.meta_title || "");
        setMetaDescription(article.meta_description || "");
        setOgImage(article.og_image || "");

        setCategories(categoryResult.data || []);
      } catch (error) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat mengambil data."
        );
      } finally {
        setLoading(false);
      }
    }

    if (articleId) {
      loadData();
    }
  }, [articleId, supabase]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user || user.id !== userId) {
        throw new Error("Sesi login tidak valid. Silakan login kembali.");
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || !profile) {
        throw new Error("Tidak dapat memverifikasi hak akses pengguna.");
      }

      const currentRole = profile.role;

      if (!["admin", "writer"].includes(currentRole)) {
        throw new Error("Anda tidak memiliki hak akses.");
      }

      const { data: currentArticle, error: articleError } = await supabase
        .from("articles")
        .select("id, author_id, status, published_at")
        .eq("id", articleId)
        .single();

      if (articleError || !currentArticle) {
        throw new Error("Artikel tidak ditemukan atau akses ditolak.");
      }

      if (currentRole === "writer") {
        if (currentArticle.author_id !== user.id) {
          throw new Error("Anda tidak dapat mengedit artikel milik pengguna lain.");
        }

        if (currentArticle.status !== "draft") {
          throw new Error(
            "Penulis hanya boleh mengedit artikel miliknya yang masih Draft."
          );
        }
      }

      const plainText = content
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .trim();

      if (!title.trim() || !slug.trim() || !plainText) {
        throw new Error("Judul, slug, dan isi artikel wajib diisi.");
      }

      if (metaTitle.length > 255) {
        throw new Error("Meta Title maksimal 255 karakter.");
      }

      if (metaDescription.length > 320) {
        throw new Error("Meta Description maksimal 320 karakter.");
      }

      if (ogImage.trim()) {
        try {
          const parsedUrl = new URL(ogImage.trim());

          if (
            parsedUrl.protocol !== "https:" &&
            parsedUrl.protocol !== "http:"
          ) {
            throw new Error();
          }
        } catch {
          throw new Error(
            "Open Graph Image harus menggunakan URL gambar yang valid (http atau https)."
          );
        }
      }

      // Penulis selalu menyimpan artikel sebagai Draft.
      const finalStatus =
        currentRole === "writer" ? "draft" : status;

      let imageUrl = featuredImage;

      if (newImage) {
        const allowedTypes = [
          "image/jpeg",
          "image/png",
          "image/webp",
        ];

        if (!allowedTypes.includes(newImage.type)) {
          throw new Error("Format gambar harus JPG, PNG, atau WebP.");
        }

        if (newImage.size > 5 * 1024 * 1024) {
          throw new Error("Ukuran gambar maksimal 5 MB.");
        }

        const extension =
          newImage.name.split(".").pop()?.toLowerCase() || "jpg";

        const filePath = `${user.id}/${Date.now()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("article-images")
          .upload(filePath, newImage, {
            upsert: false,
            contentType: newImage.type,
          });

        if (uploadError) {
          throw new Error(
            "Gagal mengunggah gambar: " + uploadError.message
          );
        }

        const { data: publicUrl } = supabase.storage
          .from("article-images")
          .getPublicUrl(filePath);

        imageUrl = publicUrl.publicUrl;
      }

      /*
       * ATURAN PENULIS DAN EDITOR:
       *
       * 1. Artikel milik Administrator:
       *    editor_id dan reviewed_at dikosongkan.
       *
       * 2. Artikel milik Penulis yang diedit Administrator:
       *    editor_id diisi ID Administrator.
       *
       * 3. reviewed_at diisi ketika Administrator menerbitkan
       *    artikel yang dibuat oleh Penulis.
       */

      const isWriterArticle =
        currentArticle.author_id !== user.id;

      const isAdminPublishingWriterArticle =
        currentRole === "admin" &&
        isWriterArticle &&
        finalStatus === "published";

      const editorId =
        currentRole === "admin" && isWriterArticle
          ? user.id
          : null;

      const reviewedAt = isAdminPublishingWriterArticle
        ? new Date().toISOString()
        : null;

      const updateData = {
        title: title.trim(),
        slug: slug.trim(),
        excerpt: excerpt.trim() || null,
        content,
        featured_image: imageUrl,
        category_id: categoryId || null,
        status: finalStatus,

        meta_title: metaTitle.trim() || null,
        meta_description: metaDescription.trim() || null,
        og_image: ogImage.trim() || null,

        published_at:
          finalStatus === "published"
            ? currentArticle.published_at || new Date().toISOString()
            : null,

        editor_id: editorId,
        reviewed_at: reviewedAt,

        updated_at: new Date().toISOString(),
      };

      let updateQuery = supabase
        .from("articles")
        .update(updateData)
        .eq("id", articleId);

      // Pembatasan tambahan untuk Penulis.
      if (currentRole === "writer") {
        updateQuery = updateQuery
          .eq("author_id", user.id)
          .eq("status", "draft");
      }

      const { data: updatedArticle, error: updateError } =
        await updateQuery.select("id").maybeSingle();

      if (updateError) {
        if (updateError.code === "23505") {
          throw new Error(
            "Slug artikel sudah digunakan. Silakan gunakan slug lain."
          );
        }

        throw new Error(
          "Gagal memperbarui artikel: " + updateError.message
        );
      }

      if (!updatedArticle) {
        throw new Error(
          "Perubahan tidak tersimpan. Artikel mungkin bukan milik Anda atau sudah bukan Draft."
        );
      }

      router.push("/admin/articles");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat memperbarui artikel."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F4F1EC] px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 text-center text-sm text-[#66615B]">
          Memuat data artikel...
        </div>
      </main>
    );
  }

  if (message && !title) {
    return (
      <main className="min-h-screen bg-[#F4F1EC] px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8">
          <p className="text-sm text-red-700">{message}</p>
          <Link
            href="/admin/articles"
            className="mt-5 inline-block text-sm font-semibold text-[#B20E03]"
          >
            ← Kembali ke Daftar Artikel
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-10 md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B20E03]">
            Solidarity Law Office
          </p>

          <h1 className="text-3xl font-bold text-[#252A30]">
            Edit Artikel
          </h1>

          <p className="mt-2 text-sm text-[#66615B]">
            Perbarui informasi dan isi artikel yang sudah tersimpan.
          </p>

          {role === "writer" && (
            <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Anda masuk sebagai Penulis. Artikel ini hanya dapat disimpan
              sebagai Draft dan tidak dapat diterbitkan.
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm md:p-8"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Judul Artikel *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Slug Artikel *
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            />
            <p className="mt-2 text-xs text-[#66615B]">
              Slug merupakan alamat artikel pada website.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Kategori Artikel
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            >
              <option value="">Pilih kategori</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Ringkasan Artikel
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              placeholder="Tuliskan ringkasan singkat artikel..."
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Isi Artikel *
            </label>
            <RichTextEditor content={content} onChange={setContent} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Gambar Utama Artikel
            </label>

            {featuredImage && (
              <div className="mb-4">
                <p className="mb-2 text-xs text-[#66615B]">
                  Gambar utama saat ini:
                </p>
                <img
                  src={featuredImage}
                  alt="Gambar utama artikel"
                  className="max-h-64 rounded-lg border border-[#E7E0D7] object-contain"
                />
              </div>
            )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) =>
                setNewImage(e.target.files?.[0] || null)
              }
              className="block w-full text-sm text-[#66615B] file:mr-4 file:rounded-md file:border-0 file:bg-[#F4F1EC] file:px-4 file:py-2 file:font-semibold file:text-[#252A30]"
            />

            <p className="mt-2 text-xs text-[#66615B]">
              Pilih gambar baru jika ingin mengganti gambar utama.
              Format JPG, PNG, atau WebP. Maksimal 5 MB.
            </p>

            {newImage && (
              <p className="mt-2 text-xs font-semibold text-[#B20E03]">
                Gambar baru dipilih: {newImage.name}
              </p>
            )}
          </div>

          <div className="space-y-5 rounded-lg border border-[#E7E0D7] bg-[#FAF8F5] p-5">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#B20E03]">
                Pengaturan SEO
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#66615B]">
                Atur judul dan deskripsi agar artikel lebih mudah dikenali
                mesin pencari serta memiliki tampilan yang baik ketika
                dibagikan ke media sosial.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252A30]">
                Meta Title
              </label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                maxLength={255}
                placeholder="Judul SEO artikel"
                className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
              <p className="mt-2 text-xs text-[#66615B]">
                {metaTitle.length}/255 karakter.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252A30]">
                Meta Description
              </label>
              <textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                maxLength={320}
                rows={4}
                placeholder="Tuliskan deskripsi singkat artikel..."
                className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
              <p className="mt-2 text-xs text-[#66615B]">
                {metaDescription.length}/320 karakter.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252A30]">
                Open Graph Image URL
              </label>
              <input
                type="url"
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
              <p className="mt-2 text-xs leading-6 text-[#66615B]">
                Masukkan URL gambar publik untuk tampilan saat artikel
                dibagikan ke WhatsApp dan media sosial.
              </p>
            </div>
          </div>

          {role === "admin" && (
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252A30]">
                Status Artikel
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              >
                <option value="draft">Draft</option>
                <option value="pending_review">Menunggu Review</option>
                <option value="published">Published</option>
              </select>
            </div>
          )}

          {role === "writer" && (
            <div className="rounded-md border border-[#E7E0D7] bg-[#FAF8F5] p-4">
              <p className="text-sm font-semibold text-[#252A30]">
                Status Artikel: Draft
              </p>
              <p className="mt-1 text-xs text-[#66615B]">
                Hanya Administrator yang dapat menerbitkan artikel.
              </p>
            </div>
          )}

          {message && (
            <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
              {message}
            </div>
          )}

          <div className="flex flex-wrap gap-3 border-t border-[#E7E0D7] pt-6">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-[#B20E03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>

            <Link
              href="/admin/articles"
              className="rounded-md border border-[#E7E0D7] px-6 py-3 text-sm font-semibold text-[#514D48] transition hover:bg-[#F4F1EC]"
            >
              Batal
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
