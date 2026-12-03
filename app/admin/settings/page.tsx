
"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type AdminUser = {
  id: string;
  email?: string;
  created_at?: string;
  last_sign_in_at?: string;
};

export default function AdminSettingsPage() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  const [user, setUser] = useState<AdminUser | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [changingPassword, setChangingPassword] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const loadUser = useCallback(async () => {
    setLoadingUser(true);

    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      setUser(null);
      router.replace("/admin/login");
    } else {
      setUser({
        id: data.user.id,
        email: data.user.email,
        created_at: data.user.created_at,
        last_sign_in_at: data.user.last_sign_in_at,
      });
    }

    setLoadingUser(false);
  }, [supabase, router]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  function formatDate(date?: string) {
    if (!date) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  }

  async function handleChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setMessageType("error");

    if (!user?.email) {
      setMessage("Informasi akun tidak ditemukan. Silakan login kembali.");
      return;
    }

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage("Semua kolom password wajib diisi.");
      return;
    }

    if (newPassword.length < 8) {
      setMessage("Password baru minimal harus terdiri dari 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Konfirmasi password baru tidak sama.");
      return;
    }

    if (currentPassword === newPassword) {
      setMessage("Password baru harus berbeda dari password lama.");
      return;
    }

    setChangingPassword(true);

    try {
      // Verifikasi password lama terlebih dahulu.
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (loginError) {
        throw new Error("Password lama yang Anda masukkan tidak benar.");
      }

      // Ubah password akun yang sedang login.
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        throw new Error("Gagal mengubah password: " + updateError.message);
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setMessage("Password berhasil diperbarui.");
      setMessageType("success");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mengubah password."
      );
      setMessageType("error");
    } finally {
      setChangingPassword(false);
    }
  }

  async function handleLogout() {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin keluar dari Admin Dashboard?"
    );

    if (!confirmed) return;

    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage("Gagal logout: " + error.message);
      setMessageType("error");
      setLoggingOut(false);
      return;
    }

    router.replace("/admin/login");
    router.refresh();
  }

  function PasswordInput({
    label,
    value,
    onChange,
    visible,
    onToggle,
    placeholder,
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    visible: boolean;
    onToggle: () => void;
    placeholder: string;
  }) {
    return (
      <div>
        <label className="mb-2 block text-sm font-semibold text-[#252A30]">
          {label}
        </label>

        <div className="relative">
          <input
            type={visible ? "text" : "password"}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            autoComplete="new-password"
            className="w-full rounded-lg border border-[#E7E0D7] bg-white px-4 py-3 pr-20 text-sm text-[#252A30] outline-none transition focus:border-[#B20E03]"
          />

          <button
            type="button"
            onClick={onToggle}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#B20E03] hover:text-[#850B04]"
          >
            {visible ? "Sembunyikan" : "Lihat"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F1EC] px-6 py-10 text-[#252A30] md:px-10">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B20E03]">
            Solidarity Law Office
          </p>

          <h1 className="text-3xl font-bold">
            Pengaturan Akun
          </h1>

          <p className="mt-2 text-sm text-[#66615B]">
            Kelola informasi akun dan keamanan administrator.
          </p>
        </div>

        {/* ACCOUNT INFORMATION */}
        <section className="mb-6 rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#252A30] text-xl font-bold text-white">
              <span>
                {user?.email?.charAt(0).toUpperCase() || "A"}
              </span>
            </div>

            <div>
              <h2 className="text-lg font-bold">
                Informasi Administrator
              </h2>
              <p className="text-sm text-[#66615B]">
                Informasi akun yang sedang digunakan.
              </p>
            </div>
          </div>

          {loadingUser ? (
            <p className="py-5 text-sm text-[#66615B]">
              Memuat informasi akun...
            </p>
          ) : user ? (
            <div className="space-y-5">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#66615B]">
                  Email Administrator
                </p>
                <div className="rounded-lg border border-[#E7E0D7] bg-[#FAF8F5] px-4 py-3 text-sm font-medium">
                  {user.email}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#66615B]">
                  ID Pengguna
                </p>
                <div className="break-all rounded-lg border border-[#E7E0D7] bg-[#FAF8F5] px-4 py-3 text-xs text-[#66615B]">
                  {user.id}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#66615B]">
                    Tanggal Akun Dibuat
                  </p>
                  <p className="text-sm text-[#252A30]">
                    {formatDate(user.created_at)}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#66615B]">
                    Login Terakhir
                  </p>
                  <p className="text-sm text-[#252A30]">
                    {formatDate(user.last_sign_in_at)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-red-600">
              Informasi akun tidak tersedia. Silakan login kembali.
            </p>
          )}
        </section>

        {/* CHANGE PASSWORD */}
        <section className="mb-6 rounded-xl border border-[#E7E0D7] bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold">
              Ubah Password
            </h2>
            <p className="mt-1 text-sm text-[#66615B]">
              Perbarui password untuk menjaga keamanan akun administrator.
            </p>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-5">

            <PasswordInput
              label="Password Lama"
              value={currentPassword}
              onChange={setCurrentPassword}
              visible={showCurrentPassword}
              onToggle={() => setShowCurrentPassword(!showCurrentPassword)}
              placeholder="Masukkan password lama"
            />

            <PasswordInput
              label="Password Baru"
              value={newPassword}
              onChange={setNewPassword}
              visible={showNewPassword}
              onToggle={() => setShowNewPassword(!showNewPassword)}
              placeholder="Masukkan password baru"
            />

            <PasswordInput
              label="Konfirmasi Password Baru"
              value={confirmPassword}
              onChange={setConfirmPassword}
              visible={showConfirmPassword}
              onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
              placeholder="Masukkan ulang password baru"
            />

            <div className="rounded-lg bg-[#FAF8F5] p-4 text-xs leading-6 text-[#66615B]">
              <p className="font-semibold text-[#252A30]">
                Ketentuan password:
              </p>
              <ul className="mt-1 list-disc pl-5">
                <li>Minimal 8 karakter.</li>
                <li>Gunakan kombinasi huruf dan angka.</li>
                <li>Hindari menggunakan password yang mudah ditebak.</li>
              </ul>
            </div>

            {message && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  messageType === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={changingPassword || loadingUser || !user}
              className="rounded-md bg-[#B20E03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {changingPassword ? "Memproses..." : "Simpan Password Baru"}
            </button>
          </form>
        </section>

        {/* LOGOUT */}
        <section className="rounded-xl border border-red-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-lg font-bold text-[#252A30]">
            Keluar dari Dashboard
          </h2>

          <p className="mt-2 text-sm leading-7 text-[#66615B]">
            Gunakan tombol di bawah ini untuk mengakhiri sesi login
            dan keluar dari Admin Dashboard Solidarity Law Office.
          </p>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-5 rounded-md border border-red-300 px-6 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
          >
            {loggingOut ? "Sedang Keluar..." : "Logout dari Admin"}
          </button>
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
