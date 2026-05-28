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

export default async function StudentProfilePage() {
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
  const fullName = profileRecord?.full_name ?? user.email ?? "Student";

  return (
    <ProfileOverview
      title="Student Profile"
      subtitle="Manage the personal identity attached to your Decree 1275 project, dashboard access, and lab entry workflow."
      fullName={fullName}
      email={user.email ?? "No email available"}
      role={profileRecord?.role ?? "student"}
      avatarUrl={getProfileDetails(metadata).avatar_url}
      details={getProfileDetails(metadata)}
      highlights={[
        {
          label: "Project Identity",
          value:
            "Your profile is connected to your startup application through owner_id.",
        },
        {
          label: "Dashboard Access",
          value:
            "Use this student profile for project tracking, QR lab access, and mentor communication.",
        },
      ]}
      profileFields={[
        { label: "Department", value: "Student adds department details here" },
        { label: "Student ID", value: "Student can add official ID metadata" },
        { label: "Bio", value: "Short founder biography and startup focus" },
        { label: "Profile Photo", value: "Student uploads their own avatar" },
      ]}
    />
  );
}
