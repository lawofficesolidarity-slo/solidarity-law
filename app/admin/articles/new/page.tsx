
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import RichTextEditor from "@/components/admin/RichTextEditor";

type Category = {
  id: string;
  name: string;
};

export default function NewArticlePage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");
  const [accessLoading, setAccessLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [status, setStatus] = useState("draft");
  const [image, setImage] = useState<File | null>(null);

  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [ogImage, setOgImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Memeriksa akun dan role pengguna.
  useEffect(() => {
    async function checkAccess() {
      setAccessLoading(true);

      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
        }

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

        setUserId(user.id);
        setRole(profile.role);
      } catch (error) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Gagal memeriksa hak akses."
        );
      } finally {
        setAccessLoading(false);
      }
    }

    checkAccess();
  }, [supabase]);

  const loadCategories = useCallback(async () => {
    setCategoriesLoading(true);

    const { data, error } = await supabase
      .from("article_categories")
      .select("id, name")
      .order("name");

    if (error) {
      setMessage("Gagal mengambil kategori: " + error.message);
      setCategories([]);
    } else {
      setCategories(data ?? []);
      setMessage("");
    }

    setCategoriesLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (role) {
      loadCategories();
    }
  }, [role, loadCategories]);

  function makeSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user || user.id !== userId) {
        throw new Error("Sesi login tidak valid. Silakan login kembali.");
      }

      // Verifikasi ulang role sebelum menyimpan artikel.
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileError || !profile) {
        throw new Error("Gagal memverifikasi hak akses pengguna.");
      }

      if (!["admin", "writer"].includes(profile.role)) {
        throw new Error("Anda tidak memiliki hak akses.");
      }

      const currentRole = profile.role;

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

      if (image) {
        const allowedTypes = [
          "image/jpeg",
          "image/png",
          "image/webp",
        ];

        if (!allowedTypes.includes(image.type)) {
          throw new Error("Format gambar harus JPG, PNG, atau WebP.");
        }

        if (image.size > 5 * 1024 * 1024) {
          throw new Error("Ukuran gambar maksimal 5 MB.");
        }
      }

      // Penulis tidak boleh menerbitkan artikel.
      const finalStatus =
        currentRole === "writer" ? "draft" : status;

      let imageUrl: string | null = null;

      if (image) {
        const extension =
          image.name.split(".").pop()?.toLowerCase() || "jpg";

        const filePath = `${user.id}/${Date.now()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("article-images")
          .upload(filePath, image, {
            upsert: false,
            contentType: image.type,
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

      const { error: insertError } = await supabase
        .from("articles")
        .insert({
          title: title.trim(),
          slug: slug.trim(),
          excerpt: excerpt.trim() || null,
          content,
          featured_image: imageUrl,
          category_id: categoryId || null,
          author_id: user.id,
          status: finalStatus,
          published_at:
            finalStatus === "published"
              ? new Date().toISOString()
              : null,
          meta_title: metaTitle.trim() || title.trim(),
          meta_description:
            metaDescription.trim() || excerpt.trim() || null,
          og_image: ogImage.trim() || null,
        });

      if (insertError) {
        throw new Error(
          insertError.code === "23505"
            ? "Slug artikel sudah digunakan. Silakan gunakan slug lain."
            : "Gagal menyimpan artikel: " + insertError.message
        );
      }

      router.push("/admin/articles");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menyimpan artikel."
      );
    } finally {
      setLoading(false);
    }
  }

  if (accessLoading) {
    return (
      <main className="min-h-screen bg-[#F4F1EC] px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 text-center text-sm text-[#66615B]">
          Memeriksa hak akses pengguna...
        </div>
      </main>
    );
  }

  if (!role || !userId) {
    return (
      <main className="min-h-screen bg-[#F4F1EC] px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-xl bg-white p-8">
          <p className="text-sm text-red-700">
            {message || "Anda tidak memiliki akses untuk membuat artikel."}
          </p>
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
            Tambah Artikel
          </h1>

          <p className="mt-2 text-sm text-[#66615B]">
            Buat artikel baru untuk website Solidarity Law Office.
          </p>

          {role === "writer" && (
            <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Anda masuk sebagai Penulis. Artikel yang dibuat akan
              otomatis tersimpan sebagai Draft dan hanya dapat
              diterbitkan oleh Administrator.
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
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSlug(makeSlug(e.target.value));
              }}
              placeholder="Masukkan judul artikel"
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              URL Artikel (Slug) *
            </label>

            <input
              required
              value={slug}
              onChange={(e) => setSlug(makeSlug(e.target.value))}
              placeholder="contoh-judul-artikel"
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            />

            <p className="mt-1 text-xs text-[#66615B]">
              URL dibuat otomatis dari judul dan masih bisa diubah.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Kategori Artikel
            </label>

            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              disabled={categoriesLoading}
              className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03] disabled:bg-gray-100"
            >
              <option value="">
                {categoriesLoading ? "Memuat kategori..." : "Pilih kategori"}
              </option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            {!categoriesLoading && categories.length === 0 && (
              <p className="mt-1 text-xs text-[#66615B]">
                Belum ada kategori yang tersedia.
              </p>
            )}

            {!categoriesLoading && categories.length > 0 && (
              <p className="mt-1 text-xs text-[#66615B]">
                Tersedia {categories.length} kategori artikel.
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Ringkasan Artikel
            </label>

            <textarea
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Tuliskan ringkasan singkat artikel"
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Isi Artikel *
            </label>

            <RichTextEditor
              content={content}
              onChange={setContent}
            />

            <p className="mt-2 text-xs text-[#66615B]">
              Gunakan toolbar untuk mengatur judul, format tulisan,
              daftar, kutipan, tautan, dan gambar.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Gambar Utama Artikel
            </label>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setImage(e.target.files?.[0] ?? null)}
              className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm"
            />

            <p className="mt-1 text-xs text-[#66615B]">
              Format JPG, PNG, atau WebP. Maksimal 5 MB.
            </p>

            {image && (
              <p className="mt-2 text-xs text-[#66615B]">
                Gambar dipilih: {image.name}
              </p>
            )}
          </div>

          <div className="space-y-5 rounded-lg border border-[#E7E0D7] bg-[#FAF8F5] p-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#B20E03]">
                Pengaturan SEO
              </p>

              <p className="mt-1 text-xs leading-6 text-[#66615B]">
                Optimalkan tampilan artikel ketika ditemukan melalui
                mesin pencari dan dibagikan ke media sosial.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252A30]">
                Meta Title
              </label>

              <input
                type="text"
                value={metaTitle}
                maxLength={255}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Judul SEO artikel"
                className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />

              <p className="mt-1 text-xs text-[#66615B]">
                {metaTitle.length}/255 karakter.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#252A30]">
                Meta Description
              </label>

              <textarea
                rows={3}
                value={metaDescription}
                maxLength={320}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Tuliskan deskripsi singkat artikel..."
                className="w-full rounded-md border border-[#E7E0D7] bg-white px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />

              <p className="mt-1 text-xs text-[#66615B]">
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

              <p className="mt-1 text-xs leading-6 text-[#66615B]">
                Masukkan URL gambar publik untuk tampilan saat artikel
                dibagikan ke WhatsApp dan media sosial.
              </p>

              {ogImage.trim() && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-semibold text-[#514D48]">
                    Pratinjau gambar:
                  </p>

                  <img
                    src={ogImage}
                    alt="Pratinjau Open Graph"
                    className="max-h-48 w-auto rounded-lg border border-[#E7E0D7] object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}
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
                <option value="draft">Simpan sebagai Draft</option>
                <option value="published">Publikasikan Artikel</option>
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

          <div className="flex flex-col-reverse gap-3 border-t border-[#E7E0D7] pt-6 sm:flex-row sm:justify-between">
            <Link
              href="/admin/articles"
              className="rounded-md border border-[#E7E0D7] px-5 py-3 text-center text-sm font-semibold text-[#514D48] hover:bg-[#F4F1EC]"
            >
              Batal
            </Link>

            <button
              type="submit"
              disabled={loading || categoriesLoading}
              className="rounded-md bg-[#B20E03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Menyimpan..." : "Simpan Artikel"}
            </button>
          </div>
        </form>

        {role === "admin" && (
          <div className="mt-6">
            <Link
              href="/admin/categories"
              className="text-sm font-semibold text-[#B20E03] hover:underline"
            >
              Kelola Kategori Artikel →
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
