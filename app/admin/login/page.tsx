
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Email atau password tidak sesuai.");
      setLoading(false);
      return;
    }

    window.location.href = "/admin";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F1EC] px-5">
      <div className="w-full max-w-md rounded-3xl border border-[#E7E0D7] bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold tracking-[0.3em] text-[#B20E03]">
            SOLIDARITY
          </p>
          <p className="text-xs tracking-[0.3em] text-[#252A30]">
            LAW OFFICE
          </p>

          <h1 className="mt-8 text-2xl font-bold text-[#252A30]">
            Administrator Login
          </h1>
          <p className="mt-2 text-sm text-[#66615B]">
            Silakan masuk untuk mengelola website.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Email Administrator
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E7E0D7] px-4 py-3 outline-none focus:border-[#B20E03]"
              placeholder="Masukkan email"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#252A30]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E7E0D7] px-4 py-3 outline-none focus:border-[#B20E03]"
              placeholder="Masukkan password"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#B20E03] px-4 py-3 font-bold text-white transition hover:bg-[#850B04] disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-[#66615B]">
          © Solidarity Law Office
        </p>
      </div>
    </main>
  );
}
