
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type SubmitForReviewButtonProps = {
  articleId: string;
};

export default function SubmitForReviewButton({
  articleId,
}: SubmitForReviewButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin mengirim artikel ini kepada Administrator untuk direview? Setelah dikirim, Anda tidak dapat mengedit artikel tersebut."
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
        alert("Sesi login tidak ditemukan. Silakan login kembali.");
        setLoading(false);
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
        console.error("SUBMIT REVIEW ERROR:", error);
        alert("Gagal mengirim artikel untuk review: " + error.message);
        setLoading(false);
        return;
      }

      if (!data) {
        alert(
          "Artikel tidak dapat dikirim. Pastikan artikel masih berstatus Draft dan merupakan milik Anda."
        );
        setLoading(false);
        return;
      }

      alert("Artikel berhasil dikirim kepada Administrator untuk direview.");

      router.refresh();
    } catch (error) {
      console.error("SUBMIT REVIEW ERROR:", error);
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
      className="inline-flex items-center justify-center rounded-md bg-[#B20E03] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#850B04] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Mengirim..." : "Kirim untuk Review"}
    </button>
  );
}
