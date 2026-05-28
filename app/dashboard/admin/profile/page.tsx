import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileOverview } from "@/components/dashboard/profile-overview";
import type { EditableProfileDetails } from "@/components/dashboard/profile-overview";

type Profile = {
  full_name?: string | null;
  role?: string | null;
  avatar_url?: string | null;
};

function getProfileDetails(metadata: Record<string, unknown>): EditableProfileDetails {
  return {
    phone: typeof metadata.phone === "string" ? metadata.phone : "",
    alternate_email:
      typeof metadata.alternate_email === "string"
        ? metadata.alternate_email
        : "",
    avatar_url: typeof metadata.avatar_url === "string" ? metadata.avatar_url : "",
    linkedin_url:
      typeof metadata.linkedin_url === "string" ? metadata.linkedin_url : "",
    website_url:
      typeof metadata.website_url === "string" ? metadata.website_url : "",
    bio: typeof metadata.bio === "string" ? metadata.bio : "",
  };
}

export default async function AdminProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  const profileRecord = profile as Profile | null;
  const metadata = user.user_metadata as Record<string, unknown>;

  if (profileRecord?.role !== "admin") {
    redirect("/login");
  }

  const fullName = profileRecord.full_name ?? user.email ?? "Administrator";

  return (
    <ProfileOverview
      title="Admin Agent Profile"
      subtitle="Manage the operational identity used for KYC verification, support desk communication, and project governance."
      fullName={fullName}
      email={user.email ?? "No email available"}
      role="admin"
      avatarUrl={getProfileDetails(metadata).avatar_url}
      details={getProfileDetails(metadata)}
      highlights={[
        {
          label: "KYC Responsibility",
          value:
            "Admin profiles appear in identity verification, approval queues, and student communication workflows.",
        },
        {
          label: "Operations Coverage",
          value:
            "Admins can define their service area, communication ownership, and escalation channels.",
        },
      ]}
      profileFields={[
        { label: "Service Area", value: "KYC, email center, governance, or support desk" },
        { label: "Shift Coverage", value: "Admin adds availability and escalation windows" },
        { label: "Contact Notes", value: "Internal communication preferences" },
        { label: "Profile Photo", value: "Admin uploads their own avatar" },
      ]}
    />
  );
}
