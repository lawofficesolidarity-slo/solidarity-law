
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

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

  // Fungsi pengalihan yang tetap membawa cookies Supabase.
  function redirectWithCookies(url: URL) {
    const response = NextResponse.redirect(url);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  const pathname = request.nextUrl.pathname;
  const isLoginPage = pathname === "/admin/login";

  // Periksa sesi pengguna.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    if (isLoginPage) {
      return supabaseResponse;
    }

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";

    return redirectWithCookies(loginUrl);
  }

  // Ambil role pengguna.
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    if (isLoginPage) {
      return supabaseResponse;
    }

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";

    return redirectWithCookies(loginUrl);
  }

  const role = profile.role;

  if (role !== "admin" && role !== "writer") {
    if (isLoginPage) {
      return supabaseResponse;
    }

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";

    return redirectWithCookies(loginUrl);
  }

  // Pengguna yang sudah login tidak perlu membuka halaman login.
  if (isLoginPage) {
    const destinationUrl = request.nextUrl.clone();

    destinationUrl.pathname =
      role === "admin" ? "/admin" : "/admin/articles";

    return redirectWithCookies(destinationUrl);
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

  // Penulis diarahkan ke daftar artikel jika membuka halaman lain.
  const articleUrl = request.nextUrl.clone();
  articleUrl.pathname = "/admin/articles";

  return redirectWithCookies(articleUrl);
}

export const config = {
  matcher: ["/admin/:path*"],
};
