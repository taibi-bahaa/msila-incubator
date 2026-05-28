import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { StudentDashboardClient } from "./student-dashboard-client";

type Profile = {
  full_name?: string | null;
};

type ProjectRecord = Record<string, unknown> | null;

function getTextValue(record: ProjectRecord, keys: string[], fallback: string) {
  if (!record) {
    return fallback;
  }

  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim().length > 0) {
      return value;
    }
  }

  return fallback;
}

export default async function StudentDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [{ data: profile }, { data: project }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("projects")
      .select("id, title, project_title, startup_name, name, status")
      .eq("owner_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const projectRecord = project as ProjectRecord;

  return (
    <StudentDashboardClient
      fullName={(profile as Profile | null)?.full_name ?? user.email ?? "Student"}
      projectTitle={getTextValue(
        projectRecord,
        ["title", "project_title", "startup_name", "name"],
        "No project submitted yet",
      )}
      projectStatus={getTextValue(
        projectRecord,
        ["status", "stage", "current_status"],
        projectRecord ? "Active incubation" : "Awaiting submission",
      )}
      hasProject={Boolean(projectRecord)}
    />
  );
}
