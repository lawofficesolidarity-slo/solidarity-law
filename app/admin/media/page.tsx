
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type MediaItem = {
  name: string;
  path: string;
  url: string;
  size: number;
  createdAt: string | null;
};

export default function AdminMediaPage() {
  const supabase = useMemo(() => createClient(), []);

  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const loadMedia = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const allFiles: MediaItem[] = [];

      async function scanFolder(path: string, depth = 0): Promise<void> {
        if (depth > 5) return;

        const { data, error } = await supabase.storage
          .from("article-images")
          .list(path, {
            limit: 100,
            sortBy: { column: "created_at", order: "desc" },
          });

        if (error) {
          throw new Error(error.message);
        }

        for (const item of data ?? []) {
          const filePath = path
            ? `${path}/${item.name}`
            : item.name;

          // Folder Storage biasanya tidak mempunyai id dan metadata file.
          if (!item.id || !item.metadata) {
            await scanFolder(filePath, depth + 1);
            continue;
          }

          const { data: publicData } = supabase.storage
            .from("article-images")
            .getPublicUrl(filePath);

          allFiles.push({
            name: item.name,
            path: filePath,
            url: publicData.publicUrl,
            size: Number(item.metadata.size ?? 0),
            createdAt: item.created_at ?? null,
          });
        }
      }

      await scanFolder("");

      allFiles.sort((a, b) => {
        return new Date(b.createdAt ?? 0).getTime() -
          new Date(a.createdAt ?? 0).getTime();
      });

      setMedia(allFiles);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? "Gagal mengambil media: " + error.message
          : "Terjadi kesalahan saat mengambil media."
      );
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function formatDate(date: string | null) {
    if (!date) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  }

  async function handleDelete(item: MediaItem) {
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus gambar "${item.name}"?\n\nGambar yang dihapus tidak dapat dipulihkan.`
    );

    if (!confirmed) return;

    setDeleting(item.path);
    setMessage("");

    const { error } = await supabase.storage
      .from("article-images")
      .remove([item.path]);

    if (error) {
      setMessage("Gagal menghapus gambar: " + error.message);
    } else {
      setMedia((current) =>
        current.filter((image) => image.path !== item.path)
      );
      setMessage("Gambar berhasil dihapus.");
    }

    setDeleting(null);
  }

  const filteredMedia = media.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.path.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-10 text-[#252A30] md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B20E03]">
              Solidarity Law Office
            </p>

            <h1 className="text-3xl font-bold">
              Media & Gambar
            </h1>

            <p className="mt-2 text-sm text-[#66615B]">
              Kelola seluruh gambar yang tersimpan di media website.
            </p>
          </div>

          <button
            type="button"
            onClick={loadMedia}
            disabled={loading}
            className="rounded-md bg-[#B20E03] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04] disabled:opacity-50"
          >
            {loading ? "Memuat..." : "↻ Muat Ulang"}
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mb-6 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#66615B]">
              Total Gambar
            </p>
            <p className="mt-2 text-3xl font-bold text-[#B20E03]">
              {media.length}
            </p>
            <p className="mt-2 text-xs text-[#66615B]">
              File gambar dalam penyimpanan
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm">
            <p className="text-sm text-[#66615B]">
              Total Ukuran Penyimpanan
            </p>
            <p className="mt-2 text-3xl font-bold text-[#B20E03]">
              {formatSize(
                media.reduce((total, item) => total + item.size, 0)
              )}
            </p>
            <p className="mt-2 text-xs text-[#66615B]">
              Akumulasi ukuran seluruh gambar
            </p>
          </div>
        </div>

        {/* MEDIA LIST */}
        <section className="rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm md:p-8">

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold">
                Galeri Media
              </h2>
              <p className="mt-1 text-sm text-[#66615B]">
                Daftar gambar yang tersimpan di Supabase Storage.
              </p>
            </div>

            <div className="w-full sm:max-w-xs">
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama gambar..."
                className="w-full rounded-md border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
            </div>
          </div>

          {message && (
            <div className="mb-5 rounded-lg border border-[#E7E0D7] bg-[#FAF8F5] p-4 text-sm text-[#514D48]">
              {message}
            </div>
          )}

          {loading ? (
            <div className="py-16 text-center text-sm text-[#66615B]">
              Sedang mengambil data gambar...
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E7E0D7] px-6 py-16 text-center">
              <div className="text-4xl">🖼️</div>
              <h3 className="mt-4 font-semibold">
                {search ? "Gambar tidak ditemukan" : "Belum ada gambar"}
              </h3>
              <p className="mt-2 text-sm text-[#66615B]">
                {search
                  ? "Coba gunakan kata pencarian lain."
                  : "Gambar yang diunggah melalui editor artikel akan muncul di sini."}
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredMedia.map((item) => (
                <div
                  key={item.path}
                  className="overflow-hidden rounded-xl border border-[#E7E0D7] bg-white"
                >
                  {/* IMAGE PREVIEW */}
                  <div className="flex h-48 items-center justify-center overflow-hidden bg-[#F4F1EC]">
                    <img
                      src={item.url}
                      alt={item.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* IMAGE INFORMATION */}
                  <div className="p-4">
                    <p
                      className="truncate text-sm font-bold text-[#252A30]"
                      title={item.name}
                    >
                      {item.name}
                    </p>

                    <p className="mt-2 text-xs text-[#66615B]">
                      Ukuran: {formatSize(item.size)}
                    </p>

                    <p className="mt-1 text-xs text-[#66615B]">
                      Diunggah: {formatDate(item.createdAt)}
                    </p>

                    <p
                      className="mt-2 break-all text-[11px] text-[#99918A]"
                      title={item.path}
                    >
                      {item.path}
                    </p>

                    <div className="mt-4 flex gap-2">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-md border border-[#E7E0D7] px-3 py-2 text-center text-xs font-semibold text-[#514D48] transition hover:border-[#B20E03] hover:text-[#B20E03]"
                      >
                        Lihat
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        disabled={deleting === item.path}
                        className="flex-1 rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        {deleting === item.path ? "Menghapus..." : "Hapus"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* BACK */}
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
