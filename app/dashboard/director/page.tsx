import { redirect } from "next/navigation";
import {
  Banknote,
  CalendarDays,
  Crown,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { BookRoomButton } from "./book-room-button";
import { StaffManagementPanel } from "./staff-management-panel";

type Profile = {
  role?: string | null;
};

type PitchReadyProject = {
  id: string;
  title: string | null;
  applicant_full_name: string | null;
  department: string | null;
};

const analytics = [
  {
    label: "Total Capital Raised",
    value: "42.6M DZD",
    detail: "Across incubated venture cohorts",
    icon: Banknote,
    accent: "text-[#4ce346]",
  },
  {
    label: "Success Rate",
    value: "78%",
    detail: "Teams reaching pitch-ready stage",
    icon: TrendingUp,
    accent: "text-[#9cf0ff]",
  },
  {
    label: "Active Patents",
    value: "39",
    detail: "Protected innovation filings",
    icon: ShieldCheck,
    accent: "text-[#4ce346]",
  },
  {
    label: "Decree 1275 Startups",
    value: "26",
    detail: "Recognized student ventures",
    icon: Lightbulb,
    accent: "text-[#9cf0ff]",
  },
] as const;

function normalizePitchProjects(rows: unknown[] | null): PitchReadyProject[] {
  if (!rows) {
    return [];
  }

  return rows.map((row, index) => {
    const project = row as Partial<PitchReadyProject> & {
      id?: string | number;
    };

    return {
      id: String(project.id ?? `pitch-ready-${index}`),
      title: project.title ?? null,
      applicant_full_name: project.applicant_full_name ?? null,
      department: project.department ?? null,
    };
  });
}

async function ensureDirector() {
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

  if ((profile as Profile | null)?.role !== "director") {
    redirect("/login");
  }

  return supabase;
}

export default async function DirectorDashboardPage() {
  const supabase = await ensureDirector();
  const { data: pitchProjects, error: pitchProjectsError } = await supabase
    .from("projects")
    .select("id, title, applicant_full_name, department")
    .eq("status", "pitch_ready")
    .order("created_at", { ascending: false });
  const scheduleProjects = normalizePitchProjects(pitchProjects);

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Executive Command
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              Global Analytics
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
              Track capital outcomes, patent velocity, staff coordination, and
              pitch panel movement across the University of M&apos;sila
              incubator ecosystem.
            </p>
          </div>

          <div className="grid size-24 shrink-0 place-items-center rounded-2xl border border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff] shadow-[0_0_40px_rgba(0,218,243,0.14)]">
            <Crown size={42} strokeWidth={1.8} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {analytics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-[#9cf0ff]/35"
            >
              <div className="flex items-center justify-between gap-4">
                <div
                  className={`grid size-12 place-items-center rounded-xl bg-white/[0.055] ${metric.accent}`}
                >
                  <Icon size={24} aria-hidden="true" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#c4c6cf]">
                  Board
                </span>
              </div>
              <p className="mt-6 text-sm font-black uppercase tracking-[0.16em] text-[#c4c6cf]">
                {metric.label}
              </p>
              <p className="mt-3 text-3xl font-black text-white">
                {metric.value}
              </p>
              <p className="mt-3 text-sm leading-6 text-[#c4c6cf]">
                {metric.detail}
              </p>
            </article>
          );
        })}
      </section>

      <section className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-6 shadow-2xl shadow-black/10 backdrop-blur-2xl sm:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
              Pitch Panel Schedule
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              Upcoming offline meetings
            </h3>
          </div>
          <CalendarDays className="text-[#4ce346]" size={26} aria-hidden="true" />
        </div>

        {pitchProjectsError ? (
          <div className="rounded-xl border border-red-300/20 bg-red-400/10 p-5 text-sm font-semibold leading-6 text-red-100">
            Could not load pitch-ready projects: {pitchProjectsError.message}
          </div>
        ) : scheduleProjects.length === 0 ? (
          <div className="rounded-xl border border-[#4ce346]/20 bg-[#041628]/70 px-4 py-10 text-center">
            <CalendarDays
              className="mx-auto text-[#4ce346]"
              size={34}
              aria-hidden="true"
            />
            <p className="mt-4 text-lg font-black text-white">
              No pitch-ready projects yet.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#c4c6cf]">
              Projects appear here after a professor schedules the team for the
              final pitch panel stage.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-separate border-spacing-y-3 text-left">
              <thead>
                <tr className="text-xs font-black uppercase tracking-[0.16em] text-[#9cf0ff]">
                  <th className="px-4 py-2">Startup Team</th>
                  <th className="px-4 py-2">Lead Student</th>
                  <th className="px-4 py-2">Department</th>
                  <th className="px-4 py-2">Proposed Date</th>
                  <th className="px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {scheduleProjects.map((project) => (
                  <tr key={project.id} className="bg-[#041628]/70">
                    <td className="rounded-l-xl border-y border-l border-white/10 px-4 py-5">
                      <p className="font-black text-white">
                        {project.title ?? "Untitled startup project"}
                      </p>
                      <p className="mt-1 text-xs text-[#c4c6cf]">
                        Professor pipeline: pitch_ready
                      </p>
                    </td>
                    <td className="border-y border-white/10 px-4 py-5 text-sm font-semibold text-[#d4e3ff]">
                      {project.applicant_full_name ?? "Unnamed applicant"}
                    </td>
                    <td className="border-y border-white/10 px-4 py-5 text-sm font-semibold text-[#d4e3ff]">
                      {project.department ?? "Department unavailable"}
                    </td>
                    <td className="border-y border-white/10 px-4 py-5">
                      <span className="inline-flex rounded-full border border-[#9cf0ff]/25 bg-[#00daf3]/10 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[#9cf0ff]">
                        Pending Scheduling
                      </span>
                    </td>
                    <td className="rounded-r-xl border-y border-r border-white/10 px-4 py-5">
                      <BookRoomButton />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <StaffManagementPanel />
    </main>
  );
}
