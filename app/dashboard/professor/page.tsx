import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  ProfessorDashboardClient,
  type MentorshipProject,
} from "./professor-dashboard-client";

type Profile = {
  role?: string | null;
};

type ProjectRecord = Record<string, unknown>;

function getTextValue(
  record: ProjectRecord,
  keys: string[],
  fallback: string,
) {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value.trim().length > 0) {
      return value;
    }
  }

  return fallback;
}

export default async function ProfessorDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if ((profile as Profile | null)?.role !== "professor") {
    redirect("/login");
  }

  const { data: projects, error: projectsError } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  const approvedProjects = Array.isArray(projects)
    ? (projects as ProjectRecord[]).map((project, index) => {
        const title = getTextValue(
          project,
          ["title", "project_title", "startup_name", "name"],
          `Untitled Project ${index + 1}`,
        );

        return {
          id:
            typeof project.id === "string" || typeof project.id === "number"
              ? String(project.id)
              : `${title}-${index}`,
          title,
          description: getTextValue(
            project,
            ["description", "summary", "abstract", "project_description"],
            "No project description has been provided yet.",
          ),
        } satisfies MentorshipProject;
      })
    : [];

  return (
    <ProfessorDashboardClient
      initialProjects={approvedProjects}
      hasProjectsError={Boolean(projectsError)}
    />
  );
}
