
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

function redirectWithCookies(
  request: NextRequest,
  destination: string,
  response: NextResponse
) {
  const url = request.nextUrl.clone();
  url.pathname = destination;

  const redirectResponse = NextResponse.redirect(url);

  // Teruskan cookie yang mungkin diperbarui oleh Supabase.
  response.cookies.getAll().forEach((cookie) => {
    redirectResponse.cookies.set(cookie);
  });

  return redirectResponse;
}

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const pathname = request.nextUrl.pathname;
  const isLoginPage = pathname === "/admin/login";

  // Periksa session pengguna.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    if (isLoginPage) {
      return supabaseResponse;
    }

    return redirectWithCookies(
      request,
      "/admin/login",
      supabaseResponse
    );
  }

  // Ambil role pengguna.
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  // Jika profil tidak ditemukan, jangan membuat redirect berulang.
  if (profileError || !profile) {
    if (isLoginPage) {
      return supabaseResponse;
    }

    return redirectWithCookies(
      request,
      "/admin/login",
      supabaseResponse
    );
  }

  const role = profile.role;

  // Hanya admin dan writer yang diperbolehkan.
  if (role !== "admin" && role !== "writer") {
    if (isLoginPage) {
      return supabaseResponse;
    }

    return redirectWithCookies(
      request,
      "/admin/login",
      supabaseResponse
    );
  }

  // Pengguna yang sudah login tidak perlu membuka halaman login.
  if (isLoginPage) {
    const destination =
      role === "admin" ? "/admin" : "/admin/articles";

    return redirectWithCookies(
      request,
      destination,
      supabaseResponse
    );
  }

  // Administrator memiliki akses ke seluruh halaman admin.
  if (role === "admin") {
    return supabaseResponse;
  }

  // Hak akses Penulis.
  const canAccessArticleList =
    pathname === "/admin/articles";

  const canCreateArticle =
    pathname === "/admin/articles/new";

  const canEditArticle =
    /^\/admin\/articles\/[^/]+\/edit$/.test(pathname);

  if (
    canAccessArticleList ||
    canCreateArticle ||
    canEditArticle
  ) {
    return supabaseResponse;
  }

  // Penulis diarahkan ke daftar artikelnya.
  return redirectWithCookies(
    request,
    "/admin/articles",
    supabaseResponse
  );
}

export const config = {
  matcher: ["/admin/:path*"],
};
