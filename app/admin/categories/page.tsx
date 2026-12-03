
"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

const defaultCategories = [
  {
    name: "Hukum Perdata",
    slug: "hukum-perdata",
    description: "Artikel mengenai hukum perdata dan penyelesaian sengketa perdata.",
  },
  {
    name: "Hukum Pidana",
    slug: "hukum-pidana",
    description: "Artikel mengenai hukum pidana dan proses peradilan pidana.",
  },
  {
    name: "Hukum Bisnis dan Perusahaan",
    slug: "hukum-bisnis-dan-perusahaan",
    description: "Artikel mengenai hukum bisnis, korporasi, dan kegiatan perusahaan.",
  },
  {
    name: "Hukum Pertanahan",
    slug: "hukum-pertanahan",
    description: "Artikel mengenai pertanahan, agraria, dan sengketa tanah.",
  },
  {
    name: "Hukum Ketenagakerjaan",
    slug: "hukum-ketenagakerjaan",
    description: "Artikel mengenai hubungan industrial dan ketenagakerjaan.",
  },
  {
    name: "Hukum Administrasi Negara",
    slug: "hukum-administrasi-negara",
    description: "Artikel mengenai hukum administrasi negara dan pelayanan publik.",
  },
  {
    name: "Berita dan Kegiatan Kantor",
    slug: "berita-dan-kegiatan-kantor",
    description: "Informasi berita, kegiatan, dan aktivitas Solidarity Law Office.",
  },
];

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminCategoriesPage() {
  const supabase = useMemo(() => createClient(), []);

  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadCategories = useCallback(async () => {
    setLoading(true);

    const { error: seedError } = await supabase
      .from("article_categories")
      .upsert(defaultCategories, {
        onConflict: "slug",
        ignoreDuplicates: true,
      });

    if (seedError) {
      setError("Gagal menyiapkan kategori: " + seedError.message);
      setLoading(false);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from("article_categories")
      .select("id, name, slug, description")
      .order("name");

    if (fetchError) {
      setError("Gagal mengambil kategori: " + fetchError.message);
    } else {
      setCategories(data ?? []);
      setError("");
    }

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  async function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = newName.trim();

    if (!name) return;

    const slug = makeSlug(name);

    if (!slug) {
      setError("Nama kategori tidak valid.");
      return;
    }

    setSaving(true);
    setMessage("");
    setError("");

    const { error: insertError } = await supabase
      .from("article_categories")
      .insert({
        name,
        slug,
        description: null,
      });

    if (insertError) {
      setError(
        insertError.code === "23505"
          ? "Nama atau slug kategori sudah digunakan."
          : "Gagal menambahkan kategori: " + insertError.message
      );
    } else {
      setNewName("");
      setMessage("Kategori berhasil ditambahkan.");
      await loadCategories();
    }

    setSaving(false);
  }

  function startEditing(category: Category) {
    setEditingId(category.id);
    setEditingName(category.name);
    setMessage("");
    setError("");
  }

  async function handleUpdate(id: string) {
    const name = editingName.trim();
    const slug = makeSlug(name);

    if (!name || !slug) {
      setError("Nama kategori tidak boleh kosong.");
      return;
    }

    setSaving(true);
    setMessage("");
    setError("");

    const { error: updateError } = await supabase
      .from("article_categories")
      .update({ name, slug })
      .eq("id", id);

    if (updateError) {
      setError(
        updateError.code === "23505"
          ? "Nama atau slug kategori sudah digunakan."
          : "Gagal mengubah kategori: " + updateError.message
      );
    } else {
      setEditingId(null);
      setEditingName("");
      setMessage("Kategori berhasil diperbarui.");
      await loadCategories();
    }

    setSaving(false);
  }

  async function handleDelete(category: Category) {
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus kategori "${category.name}"?`
    );

    if (!confirmed) return;

    setSaving(true);
    setMessage("");
    setError("");

    const { error: deleteError } = await supabase
      .from("article_categories")
      .delete()
      .eq("id", category.id);

    if (deleteError) {
      setError("Gagal menghapus kategori: " + deleteError.message);
    } else {
      setMessage("Kategori berhasil dihapus.");
      await loadCategories();
    }

    setSaving(false);
  }

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-10 md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B20E03]">
            Solidarity Law Office
          </p>
          <h1 className="text-3xl font-bold text-[#252A30]">
            Manajemen Kategori
          </h1>
          <p className="mt-2 text-sm text-[#66615B]">
            Kelola kategori untuk pengelompokan artikel website.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-[#252A30]">
            Tambah Kategori Baru
          </h2>

          <form
            onSubmit={handleAdd}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Masukkan nama kategori baru"
              className="min-w-0 flex-1 rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
            />

            <button
              type="submit"
              disabled={saving || !newName.trim()}
              className="rounded-md bg-[#B20E03] px-6 py-3 text-sm font-semibold text-white hover:bg-[#850B04] disabled:opacity-50"
            >
              {saving ? "Menyimpan..." : "+ Tambah Kategori"}
            </button>
          </form>
          <p className="mt-2 text-xs text-[#66615B]">
            Slug kategori akan dibuat otomatis berdasarkan nama kategori.
          </p>
        </div>

        {message && (
          <div className="mb-5 rounded-md bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-md bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#252A30]">
              Daftar Kategori
            </h2>
            <span className="text-sm text-[#66615B]">
              {categories.length} kategori
            </span>
          </div>

          {loading ? (
            <p className="py-10 text-center text-sm text-[#66615B]">
              Memuat kategori...
            </p>
          ) : categories.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#66615B]">
              Belum ada kategori.
            </p>
          ) : (
            <div className="space-y-3">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className="flex flex-col gap-4 rounded-lg border border-[#E7E0D7] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    {editingId === category.id ? (
                      <input
                        autoFocus
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleUpdate(category.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        className="w-full rounded-md border border-[#B20E03] px-3 py-2 text-sm outline-none"
                      />
                    ) : (
                      <>
                        <p className="font-semibold text-[#252A30]">
                          {index + 1}. {category.name}
                        </p>
                        <p className="mt-1 text-xs text-[#66615B]">
                          /{category.slug}
                        </p>
                        {category.description && (
                          <p className="mt-1 text-xs text-[#66615B]">
                            {category.description}
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  <div className="flex shrink-0 gap-2">
                    {editingId === category.id ? (
                      <>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => handleUpdate(category.id)}
                          className="rounded-md bg-[#B20E03] px-4 py-2 text-xs font-semibold text-white hover:bg-[#850B04] disabled:opacity-50"
                        >
                          Simpan
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-md border border-[#E7E0D7] px-4 py-2 text-xs font-semibold text-[#514D48]"
                        >
                          Batal
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => startEditing(category)}
                          className="rounded-md border border-[#E7E0D7] px-4 py-2 text-xs font-semibold text-[#514D48] hover:bg-[#F4F1EC]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => handleDelete(category)}
                          className="rounded-md border border-red-200 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                        >
                          Hapus
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <Link
            href="/admin"
            className="text-sm font-semibold text-[#B20E03] hover:underline"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
