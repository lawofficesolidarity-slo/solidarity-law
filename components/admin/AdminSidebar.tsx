
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type MenuItem = {
  label: string;
  href: string;
};

export default function AdminSidebar() {
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadRole() {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          if (mounted) {
            setRole(null);
            setLoading(false);
          }
          return;
        }

        const { data: profile, error } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle();

        if (!mounted) return;

        if (error) {
          console.error("Gagal mengambil role sidebar:", error);
          setRole(null);
        } else {
          setRole(profile?.role ?? null);
        }
      } catch (error) {
        console.error("Sidebar error:", error);

        if (mounted) {
          setRole(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadRole();

    return () => {
      mounted = false;
    };
  }, []);

  if (pathname === "/admin/login") {
    return null;
  }

  const adminMenus: MenuItem[] = [
    { label: "Dashboard", href: "/admin" },
    { label: "Manajemen Artikel", href: "/admin/articles" },
    { label: "Kategori Artikel", href: "/admin/categories" },
    { label: "Media & Gambar", href: "/admin/media" },
    { label: "Pengaturan Akun", href: "/admin/settings" },
    { label: "Manajemen Pengguna", href: "/admin/users" },
  ];

  const writerMenus: MenuItem[] = [
    { label: "Manajemen Artikel", href: "/admin/articles" },
  ];

  // Jika role belum terbaca, tampilkan menu administrator.
  // Hak akses sebenarnya tetap diperiksa oleh proxy dan server.
  const menus =
    role === "writer" ? writerMenus : adminMenus;

  return (
    <aside className="fixed left-0 top-[70px] z-40 flex h-[calc(100vh-70px)] w-[245px] flex-col overflow-y-auto bg-[#252A30] text-white">
      <div className="border-b border-white/10 px-6 py-7">
        <p className="text-xl font-bold tracking-wide">
          SOLIDARITY
        </p>
        <p className="text-xs font-semibold tracking-[0.25em] text-[#D2B48C]">
          LAW OFFICE
        </p>
      </div>

      <div className="px-5 py-7">
        <p className="mb-5 text-[11px] font-bold tracking-[0.2em] text-[#D2B48C]">
          MAIN MENU
        </p>

        {loading && (
          <p className="mb-3 text-xs text-white/50">
            Memuat informasi akun...
          </p>
        )}

        <nav className="space-y-2">
          {menus.map((menu) => {
            const active =
              menu.href === "/admin"
                ? pathname === "/admin"
                : pathname === menu.href ||
                  pathname.startsWith(`${menu.href}/`);

            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#B20E03] text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {menu.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/10 px-6 py-5">
        <p className="text-xs text-white/50">
          Solidarity Law Office
        </p>
        <p className="mt-1 text-xs text-[#D2B48C]">
          Content Management System
        </p>
      </div>
    </aside>
  );
}
