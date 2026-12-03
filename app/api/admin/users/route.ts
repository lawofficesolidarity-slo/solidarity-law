
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// =====================================================
// MEMERIKSA HAK AKSES ADMINISTRATOR
// =====================================================

async function verifyAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Anda harus login terlebih dahulu." },
        { status: 401 }
      ),
    };
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (error || profile?.role !== "admin") {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Akses hanya untuk Administrator." },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true,
    response: null,
  };
}

// =====================================================
// GET: MENAMPILKAN DAFTAR PENGGUNA
// =====================================================

export async function GET() {
  try {
    const access = await verifyAdmin();

    if (!access.authorized) {
      return access.response!;
    }

    const adminClient = createAdminClient();

    const { data: profiles, error } = await adminClient
      .from("profiles")
      .select("id, full_name, role, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("DETAIL ERROR PROFILES:", error);

      return NextResponse.json(
        {
          error: "Gagal mengambil data pengguna.",
          detail: error.message,
          code: error.code,
        },
        { status: 500 }
      );
    }

    const { data: authData, error: authError } =
      await adminClient.auth.admin.listUsers({
        page: 1,
        perPage: 1000,
      });

    if (authError) {
      console.error("DETAIL ERROR AUTH USERS:", authError);

      return NextResponse.json(
        {
          error: "Gagal mengambil daftar akun.",
          detail: authError.message,
        },
        { status: 500 }
      );
    }

    const users = (profiles || []).map((profile) => {
      const authUser = authData.users.find(
        (item) => item.id === profile.id
      );

      return {
        id: profile.id,
        full_name:
          profile.full_name ||
          authUser?.user_metadata?.full_name ||
          "-",
        email: authUser?.email || "-",
        role: profile.role,
        created_at: profile.created_at,
      };
    });

    return NextResponse.json({ users });
  } catch (error) {
    console.error("GET USERS ERROR:", error);

    return NextResponse.json(
      {
        error: "Terjadi kesalahan pada server.",
        detail:
          error instanceof Error
            ? error.message
            : "Kesalahan tidak diketahui.",
      },
      { status: 500 }
    );
  }
}

// =====================================================
// POST: MEMBUAT AKUN PENULIS
// =====================================================

export async function POST(request: NextRequest) {
  try {
    const access = await verifyAdmin();

    if (!access.authorized) {
      return access.response!;
    }

    const body = await request.json();

    const fullName =
      typeof body.full_name === "string"
        ? body.full_name.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    if (!fullName || !email || !password) {
      return NextResponse.json(
        {
          error: "Nama, email, dan password wajib diisi.",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password minimal 8 karakter." },
        { status: 400 }
      );
    }

    const adminClient = createAdminClient();

    const { data: createdUser, error: createError } =
      await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          full_name: fullName,
        },
      });

    if (createError || !createdUser.user) {
      console.error("CREATE USER ERROR:", createError);

      return NextResponse.json(
        {
          error:
            createError?.message ||
            "Gagal membuat akun Penulis.",
        },
        { status: 400 }
      );
    }

    const { error: profileError } = await adminClient
      .from("profiles")
      .update({
        full_name: fullName,
        role: "writer",
        updated_at: new Date().toISOString(),
      })
      .eq("id", createdUser.user.id);

    if (profileError) {
      console.error("CREATE PROFILE ERROR:", profileError);

      await adminClient.auth.admin.deleteUser(
        createdUser.user.id
      );

      return NextResponse.json(
        {
          error:
            "Profil gagal dibuat. Akun baru telah dibatalkan.",
          detail: profileError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Akun Penulis berhasil dibuat.",
        user: {
          id: createdUser.user.id,
          email: createdUser.user.email,
          full_name: fullName,
          role: "writer",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST USERS ERROR:", error);

    return NextResponse.json(
      {
        error: "Terjadi kesalahan pada server.",
        detail:
          error instanceof Error
            ? error.message
            : "Kesalahan tidak diketahui.",
      },
      { status: 500 }
    );
  }
}
