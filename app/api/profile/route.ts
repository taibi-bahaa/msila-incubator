import { NextResponse } from "next/server";
import { createClient as createSupabaseAdminClient } from "@supabase/supabase-js";
import { createClient as createServerClient } from "@/lib/supabase/server";

type ProfileUpdatePayload = {
  full_name?: unknown;
  phone?: unknown;
  alternate_email?: unknown;
  avatar_url?: unknown;
  linkedin_url?: unknown;
  website_url?: unknown;
  bio?: unknown;
};

function sanitizeText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function PATCH(request: Request) {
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

  let payload: ProfileUpdatePayload;

  try {
    payload = (await request.json()) as ProfileUpdatePayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const fullName = sanitizeText(payload.full_name);
  const metadata = {
    phone: sanitizeText(payload.phone),
    alternate_email: sanitizeText(payload.alternate_email),
    avatar_url: sanitizeText(payload.avatar_url),
    linkedin_url: sanitizeText(payload.linkedin_url),
    website_url: sanitizeText(payload.website_url),
    bio: sanitizeText(payload.bio),
  };

  const adminSupabase = createSupabaseAdminClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const profileUpdates = {
    ...(fullName ? { full_name: fullName } : {}),
    ...metadata,
  };

  if (Object.keys(profileUpdates).length > 0) {
    const { error: profileError } = await adminSupabase
      .from("profiles")
      .update(profileUpdates)
      .eq("id", user.id);

    if (profileError) {
      return NextResponse.json(
        { error: profileError.message },
        { status: 500 },
      );
    }
  }

  const { error: metadataError } = await adminSupabase.auth.admin.updateUserById(
    user.id,
    {
      user_metadata: {
        ...user.user_metadata,
        ...metadata,
      },
    },
  );

  if (metadataError) {
    return NextResponse.json(
      { error: metadataError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({
    success: true,
    profile: {
      full_name: fullName,
      ...metadata,
    },
  });
}
