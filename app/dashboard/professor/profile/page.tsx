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

export default async function ProfessorProfilePage() {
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

  if (profileRecord?.role !== "professor") {
    redirect("/login");
  }

  const fullName = profileRecord.full_name ?? user.email ?? "Professor";

  return (
    <ProfileOverview
      title="Teacher Profile"
      subtitle="Maintain your mentoring identity, academic expertise, availability, and pitch panel responsibilities."
      fullName={fullName}
      email={user.email ?? "No email available"}
      role="professor"
      avatarUrl={getProfileDetails(metadata).avatar_url}
      details={getProfileDetails(metadata)}
      highlights={[
        {
          label: "Mentorship Coverage",
          value:
            "This profile powers professor identity across approved projects and pitch scheduling.",
        },
        {
          label: "Academic Signal",
          value:
            "Teachers can complete their discipline, lab access permissions, and startup coaching focus.",
        },
      ]}
      profileFields={[
        { label: "Faculty", value: "Professor adds faculty or department" },
        { label: "Expertise", value: "AI, biotech, business model, IP, or lab domain" },
        { label: "Office Hours", value: "Teacher defines availability for students" },
        { label: "Profile Photo", value: "Professor uploads their own avatar" },
      ]}
    />
  );
}
