
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Props = {
  articleId: string;
};

export default function SubmitForReviewButton({ articleId }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit() {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin mengirim artikel ini kepada Administrator untuk ditinjau? Setelah dikirim, Anda tidak dapat mengedit artikel sampai dikembalikan ke status Draft."
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        alert("Sesi login Anda berakhir. Silakan login kembali.");
        return;
      }

      const { data, error } = await supabase
        .from("articles")
        .update({
          status: "pending_review",
          updated_at: new Date().toISOString(),
        })
        .eq("id", articleId)
        .eq("author_id", user.id)
        .eq("status", "draft")
        .select("id")
        .maybeSingle();

      if (error) {
        console.error("Gagal mengirim artikel:", error);
        alert("Artikel gagal dikirim. Silakan coba kembali.");
        return;
      }

      if (!data) {
        alert(
          "Artikel tidak dapat dikirim. Pastikan artikel masih berstatus Draft."
        );
        return;
      }

      alert("Artikel berhasil dikirim kepada Administrator untuk ditinjau.");

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSubmit}
      disabled={loading}
      className="mt-2 inline-flex items-center justify-center rounded-md bg-[#252A30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#B20E03] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? "Mengirim..." : "Kirim ke Administrator"}
    </button>
  );
}
