
"use client";

import { useEffect, useState, FormEvent } from "react";

type UserAccount = {
  id: string;
  full_name: string;
  email: string;
  role: "admin" | "writer";
  created_at: string;
};

export default function UserManagementPage() {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function loadUsers() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/users");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal mengambil data pengguna.");
      }

      setUsers(result.users || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal membuat akun.");
      }

      setMessage("Akun Penulis berhasil dibuat.");
      setFullName("");
      setEmail("");
      setPassword("");

      await loadUsers();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan."
      );
    } finally {
      setSaving(false);
    }
  }

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const writerCount = users.filter(
    (user) => user.role === "writer"
  ).length;

  return (
    <div className="min-h-screen bg-[#F4F1EC] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B20E03]">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#252A30]">
            Manajemen Akun
          </h1>

          <p className="mt-2 text-sm text-[#66615B]">
            Kelola akun Administrator dan Penulis Solidarity Law Office.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#E7E0D7] bg-white p-6">
            <p className="text-sm text-[#66615B]">
              Total Pengguna
            </p>
            <p className="mt-2 text-3xl font-bold text-[#252A30]">
              {users.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E0D7] bg-white p-6">
            <p className="text-sm text-[#66615B]">
              Administrator
            </p>
            <p className="mt-2 text-3xl font-bold text-[#B20E03]">
              {adminCount}
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E0D7] bg-white p-6">
            <p className="text-sm text-[#66615B]">
              Penulis
            </p>
            <p className="mt-2 text-3xl font-bold text-[#252A30]">
              {writerCount}
            </p>
          </div>

        </div>

        <div className="mb-8 rounded-xl border border-[#E7E0D7] bg-white p-6 md:p-8">

          <h2 className="mb-6 text-xl font-bold text-[#252A30]">
            Tambah Akun Penulis
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-[#252A30]">
                Nama Lengkap
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                required
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-lg border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#252A30]">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="penulis@email.com"
                className="w-full rounded-lg border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#252A30]">
                Password Awal
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
                placeholder="Minimal 8 karakter"
                className="w-full rounded-lg border border-[#E7E0D7] px-4 py-3 text-sm outline-none focus:border-[#B20E03]"
              />
            </div>

            <p className="text-xs text-[#66615B]">
              Akun baru otomatis diberikan hak akses sebagai Penulis.
            </p>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#B20E03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#850B04] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Membuat Akun..." : "Tambah Penulis"}
            </button>

          </form>

          {message && (
            <p className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

        </div>

        <div className="overflow-hidden rounded-xl border border-[#E7E0D7] bg-white">

          <div className="flex items-center justify-between border-b border-[#E7E0D7] p-6">
            <div>
              <h2 className="text-xl font-bold text-[#252A30]">
                Daftar Pengguna
              </h2>
              <p className="mt-1 text-sm text-[#66615B]">
                Seluruh akun yang terdaftar dalam sistem.
              </p>
            </div>

            <button
              onClick={loadUsers}
              disabled={loading}
              className="rounded-lg border border-[#E7E0D7] px-4 py-2 text-sm font-medium text-[#252A30] hover:bg-[#F4F1EC]"
            >
              {loading ? "Memuat..." : "Muat Ulang"}
            </button>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-[#66615B]">
              Memuat data pengguna...
            </div>
          ) : users.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#66615B]">
              Belum ada pengguna yang ditemukan.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">

                <thead className="bg-[#F4F1EC] text-[#514D48]">
                  <tr>
                    <th className="px-6 py-4">Nama</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Tanggal Terdaftar</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E7E0D7]">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-[#FAF9F7]">

                      <td className="px-6 py-4 font-medium text-[#252A30]">
                        {user.full_name}
                      </td>

                      <td className="px-6 py-4 text-[#66615B]">
                        {user.email}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.role === "admin"
                              ? "bg-red-100 text-[#B20E03]"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {user.role === "admin"
                            ? "Administrator"
                            : "Penulis"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-[#66615B]">
                        {new Date(user.created_at).toLocaleDateString(
                          "id-ID",
                          {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
