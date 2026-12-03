
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogoutButton() {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  if (pathname === "/admin/login") {
    return null;
  }

  async function handleLogout() {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin keluar dari akun?"
    );

    if (!confirmed) return;

    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Gagal logout. Silakan coba kembali.");
      setLoading(false);
      return;
    }

    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex justify-end border-b border-[#E7E0D7] bg-white px-6 py-3">
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="rounded-md bg-[#B20E03] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#850B04] disabled:opacity-60"
      >
        {loading ? "Keluar..." : "Logout"}
      </button>
    </div>
  );
}
