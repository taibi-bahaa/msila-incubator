"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  CalendarCheck2,
  ClipboardList,
  Loader2,
  MessageSquareText,
  Presentation,
  UsersRound,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export type MentorshipProject = {
  id: string;
  title: string;
  description: string;
};

const supervisedTeams = [
  {
    name: "Green BioPack",
    students: "4 students",
    focus: "Biodegradable packaging",
    stage: "Prototype validation",
  },
  {
    name: "Smart Irrigation DZ",
    students: "3 students",
    focus: "AgriTech IoT",
    stage: "Mentorship sprint",
  },
  {
    name: "MedTrack M'sila",
    students: "5 students",
    focus: "Digital health records",
    stage: "Pilot planning",
  },
] as const;

type ProfessorDashboardClientProps = {
  initialProjects: MentorshipProject[];
  hasProjectsError: boolean;
};

export function ProfessorDashboardClient({
  initialProjects,
  hasProjectsError,
}: ProfessorDashboardClientProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [schedulingProjectId, setSchedulingProjectId] = useState<string | null>(
    null,
  );

  async function handleSchedulePitchPanel(projectId: string) {
    if (schedulingProjectId) {
      return;
    }

    setSchedulingProjectId(projectId);

    const supabase = createClient();
    const { error } = await supabase
      .from("projects")
      .update({ status: "pitch_ready" })
      .eq("id", projectId);

    if (error) {
      toast.error("Pitch scheduling failed", {
        description: error.message,
      });
      setSchedulingProjectId(null);
      return;
    }

    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId),
    );
    setSchedulingProjectId(null);
    toast.success("Pitch Scheduled!", {
      description: "The student and jury have been notified.",
    });
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Professor Mentorship Center
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              Active Mentorships
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
              Guide KYC-approved Decree 1275 teams into the next pitch panel
              milestone with fast scheduling and mentor oversight.
            </p>
          </div>

          <div className="grid size-24 shrink-0 place-items-center rounded-2xl border border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff] shadow-[0_0_40px_rgba(0,218,243,0.14)]">
            <Presentation size={42} strokeWidth={1.8} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
              Active Mentorships
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              {projects.length} project{projects.length === 1 ? "" : "s"}{" "}
              ready for pitch scheduling
            </h3>
          </div>
          <MessageSquareText
            className="hidden text-[#4ce346] sm:block"
            size={24}
            aria-hidden="true"
          />
        </div>

        {hasProjectsError ? (
          <div className="rounded-xl border border-red-300/20 bg-red-400/10 p-6 text-sm font-semibold leading-6 text-red-100">
            The mentorship queue could not be loaded. Please try again later.
          </div>
        ) : projects.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {projects.map((project) => {
                const isScheduling = schedulingProjectId === project.id;

                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      scale: 0.92,
                      height: 0,
                      marginTop: 0,
                      marginBottom: 0,
                      paddingTop: 0,
                      paddingBottom: 0,
                    }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl transition-colors duration-300 hover:border-[#9cf0ff]/35 hover:bg-[#9cf0ff]/[0.06]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                          Admin KYC Approved
                        </p>
                        <h4 className="mt-3 text-2xl font-black leading-tight text-[#d4e3ff]">
                          {project.title}
                        </h4>
                      </div>
                      <span className="rounded-full border border-[#9cf0ff]/20 bg-[#00daf3]/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-[#9cf0ff]">
                        Approved
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-[#c4c6cf]">
                      {project.description}
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <button
                        onClick={() => handleSchedulePitchPanel(project.id)}
                        disabled={Boolean(schedulingProjectId)}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-5 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.18)] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isScheduling ? (
                          <>
                            <Loader2
                              className="animate-spin"
                              size={17}
                              aria-hidden="true"
                            />
                            Scheduling
                          </>
                        ) : (
                          <>
                            <CalendarCheck2 size={17} aria-hidden="true" />
                            Schedule Pitch Panel
                          </>
                        )}
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-8 text-center backdrop-blur-2xl">
            <ClipboardList
              className="mx-auto text-[#9cf0ff]"
              size={38}
              aria-hidden="true"
            />
            <h4 className="mt-5 text-2xl font-black text-white">
              No active mentorships waiting for pitch scheduling
            </h4>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#c4c6cf]">
              Projects with `approved` status will appear here as soon as the
              administrator completes KYC and moves them into mentorship.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-[#4ce346]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-[0_0_55px_rgba(76,227,70,0.08)] backdrop-blur-2xl sm:p-9">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
              Mentorship
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              My Supervised Teams
            </h3>
          </div>
          <UsersRound className="text-[#4ce346]" size={25} aria-hidden="true" />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {supervisedTeams.map((team) => (
            <article
              key={team.name}
              className="rounded-xl border border-white/10 bg-[#041628]/55 p-5"
            >
              <h4 className="text-xl font-black text-[#d4e3ff]">
                {team.name}
              </h4>
              <p className="mt-2 text-sm font-bold text-[#9cf0ff]">
                {team.students}
              </p>
              <p className="mt-4 text-sm leading-6 text-[#c4c6cf]">
                {team.focus}
              </p>
              <p className="mt-5 rounded-full border border-[#4ce346]/25 bg-[#002501]/35 px-3 py-2 text-xs font-black uppercase tracking-wider text-[#4ce346]">
                {team.stage}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
