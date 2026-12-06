import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient as createSupabaseAdminClient } from "@supabase/supabase-js";
import { createClient as createServerClient } from "@/lib/supabase/server";

const allowedRoles = new Set(["admin", "professor"]);

function generateTemporaryPassword() {
  return randomBytes(12).toString("base64url");
}

type InvitePayload = {
  email?: unknown;
  role?: unknown;
};

function normalizeEmail(email: unknown) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function normalizeRole(role: unknown) {
  if (typeof role !== "string") {
    return null;
  }

  const normalizedRole = role.trim().toLowerCase();

  return allowedRoles.has(normalizedRole) ? normalizedRole : null;
}

function isExistingUserError(message: string) {
  const normalizedMessage = message.toLowerCase();

  return (
    normalizedMessage.includes("already") ||
    normalizedMessage.includes("registered") ||
    normalizedMessage.includes("exists")
  );
}

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: "Supabase admin environment variables are not configured." },
      { status: 500 },
    );
  }

  const serverSupabase = await createServerClient();
  const {
    data: { user },
  } = await serverSupabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data: profile } = await serverSupabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if ((profile as { role?: string | null } | null)?.role !== "director") {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  let payload: InvitePayload;

  try {
    payload = (await request.json()) as InvitePayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const email = normalizeEmail(payload.email);
  const role = normalizeRole(payload.role);

  if (!email || !role) {
    return NextResponse.json(
      { error: "A valid email and role are required." },
      { status: 400 },
    );
  }

  const adminSupabase = createSupabaseAdminClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const temporaryPassword = generateTemporaryPassword();

  const { data: createdUserData, error: createUserError } =
    await adminSupabase.auth.admin.createUser({
      email,
      password: temporaryPassword,
      email_confirm: true,
    });

  if (createUserError || !createdUserData.user) {
    const message =
      createUserError?.message ?? "Supabase did not return a created user.";

    return NextResponse.json(
      {
        error: isExistingUserError(message)
          ? "A staff account already exists for this email."
          : message,
      },
      { status: isExistingUserError(message) ? 409 : 400 },
    );
  }

  const { error: profileInsertError } = await adminSupabase
    .from("profiles")
    .upsert(
      {
        id: createdUserData.user.id,
        role,
        full_name: "New Staff Member",
      },
      { onConflict: "id" },
    );

  if (profileInsertError) {
    await adminSupabase.auth.admin.deleteUser(createdUserData.user.id);

    return NextResponse.json(
      { error: profileInsertError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({
    success: true,
    userId: createdUserData.user.id,
    email,
    role,
    temporaryPassword,
  });
}
