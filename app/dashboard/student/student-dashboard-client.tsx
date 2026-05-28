"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  CalendarCheck2,
  ClipboardCheck,
  FileCheck2,
  FileUp,
  Loader2,
  MessageSquareText,
  QrCode,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

const quickActions = [
  {
    title: "Upload Milestone Document",
    description: "Submit validation files, progress reports, and proof of work.",
    icon: FileUp,
  },
  {
    title: "Message Supervising Professor",
    description: "Ask for feedback, schedule reviews, and keep supervision moving.",
    icon: MessageSquareText,
  },
] as const;

type StudentDashboardClientProps = {
  fullName: string;
  projectTitle: string;
  projectStatus: string;
  hasProject: boolean;
};

const pipelineSteps = [
  {
    title: "Application Submitted",
    description: "Your Decree 1275 project is in the BISpace system.",
    icon: FileCheck2,
    activeStatuses: ["pending_kyc"],
  },
  {
    title: "Under Administrative Review",
    description: "The admin team is reviewing your profile and KYC documents.",
    icon: ClipboardCheck,
    activeStatuses: ["pending_kyc"],
  },
  {
    title: "Approved & Mentor Assigned",
    description: "Your project passed KYC and is ready for mentorship.",
    icon: UserCheck,
    activeStatuses: ["approved"],
  },
  {
    title: "Pitch Panel Scheduled",
    description: "Your supervising professor moved you to the pitch stage.",
    icon: CalendarCheck2,
    activeStatuses: ["pitch_ready"],
  },
] as const;

const statusOrder: Record<string, number> = {
  pending_kyc: 1,
  approved: 2,
  pitch_ready: 3,
};

function normalizeStatus(status: string) {
  return status.trim().toLowerCase();
}

export function StudentDashboardClient({
  fullName,
  projectTitle,
  projectStatus,
  hasProject,
}: StudentDashboardClientProps) {
  const [isGeneratingQr, setIsGeneratingQr] = useState(false);
  const [hasGeneratedQr, setHasGeneratedQr] = useState(false);
  const normalizedProjectStatus = normalizeStatus(projectStatus);
  const currentStatusOrder = statusOrder[normalizedProjectStatus] ?? 0;

  async function handleGenerateQr() {
    if (isGeneratingQr) {
      return;
    }

    setIsGeneratingQr(true);

    await new Promise((resolve) => {
      setTimeout(resolve, 1500);
    });

    setIsGeneratingQr(false);
    setHasGeneratedQr(true);
    toast.success("QR Code Generated", {
      description: "Your temporary access pass for the FabLab is ready.",
    });
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
                Welcome & Status
              </p>
              <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] bg-clip-text text-transparent">
                  {fullName}
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
                Track your Decree 1275 startup, communicate with supervisors,
                and bridge digital approvals with physical lab access.
              </p>
            </div>

            <div className="grid size-24 shrink-0 place-items-center rounded-2xl border border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff] shadow-[0_0_40px_rgba(0,218,243,0.14)]">
              <Rocket size={42} strokeWidth={1.8} aria-hidden="true" />
            </div>
          </div>
        </div>

        <article className="rounded-xl border border-[#9cf0ff]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_45px_rgba(0,218,243,0.08)] backdrop-blur-2xl">
          <div className="flex items-center gap-3 text-[#9cf0ff]">
            <ShieldCheck size={22} aria-hidden="true" />
            <p className="text-xs font-black uppercase tracking-[0.18em]">
              Project Status
            </p>
          </div>
          <h3 className="mt-6 text-2xl font-black leading-tight text-white">
            {projectTitle}
          </h3>
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#001f24]">
              Decree 1275
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#c4c6cf]">
              {projectStatus}
            </span>
          </div>
        </article>
      </section>

      <section className="rounded-xl border border-[#9cf0ff]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-6 shadow-[0_0_55px_rgba(0,218,243,0.08)] backdrop-blur-2xl sm:p-8">
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
              Decree 1275 Progress Tracker
            </p>
            <h2 className="mt-2 text-2xl font-black text-white">
              Pipeline status
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c4c6cf]">
              Follow your project from submission through administrative review,
              mentorship approval, and final pitch scheduling.
            </p>
          </div>
          <span className="w-fit rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#c4c6cf]">
            {hasProject ? projectStatus : "No project yet"}
          </span>
        </div>

        {hasProject ? (
          <div className="grid gap-4 lg:grid-cols-4">
            {pipelineSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = (
                step.activeStatuses as readonly string[]
              ).includes(normalizedProjectStatus);
              const isComplete = currentStatusOrder > index + 1;
              const stateLabel = isActive
                ? "Active"
                : isComplete
                  ? "Completed"
                  : "Pending";

              return (
                <article
                  key={step.title}
                  className={`relative overflow-hidden rounded-xl border p-5 backdrop-blur-2xl transition duration-300 ${
                    isActive
                      ? "border-[#4ce346]/45 bg-[#4ce346]/[0.08] shadow-[0_0_32px_rgba(76,227,70,0.11)]"
                      : isComplete
                        ? "border-[#9cf0ff]/35 bg-[#00daf3]/[0.07]"
                        : "border-white/10 bg-[#041628]/55"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`grid size-12 place-items-center rounded-xl ${
                        isActive
                          ? "bg-[#4ce346]/15 text-[#4ce346]"
                          : isComplete
                            ? "bg-[#00daf3]/15 text-[#9cf0ff]"
                            : "bg-white/[0.055] text-[#c4c6cf]"
                      }`}
                    >
                      <Icon size={23} aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-wider ${
                        isActive
                          ? "border-[#4ce346]/35 bg-[#002501]/35 text-[#4ce346]"
                          : isComplete
                            ? "border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff]"
                            : "border-white/10 bg-white/[0.04] text-[#c4c6cf]"
                      }`}
                    >
                      {stateLabel}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                    Stage {index + 1}
                  </p>
                  <h3 className="mt-2 text-lg font-black leading-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#c4c6cf]">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-[#4ce346]/20 bg-[#041628]/70 p-8 text-center">
            <Rocket
              className="mx-auto text-[#4ce346]"
              size={40}
              aria-hidden="true"
            />
            <h3 className="mt-5 text-2xl font-black text-white">
              No Decree 1275 project submitted yet
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#c4c6cf]">
              Submit your startup application to unlock the full BISpace
              dashboard pipeline and begin administrative review.
            </p>
            <Link
              href="/apply"
              className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.22)] transition hover:scale-[1.02]"
            >
              Submit Project
            </Link>
          </div>
        )}
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
              Section B
            </p>
            <h2 className="mt-2 text-2xl font-black text-white">
              Quick Actions
            </h2>
          </div>
          <Sparkles className="text-[#4ce346]" size={24} aria-hidden="true" />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <article
                key={action.title}
                className="group rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-[#9cf0ff]/45 hover:bg-[#9cf0ff]/[0.07]"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-[#00daf3]/10 text-[#9cf0ff] transition group-hover:scale-105">
                  <Icon size={23} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-black text-[#d4e3ff]">
                  {action.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#c4c6cf]">
                  {action.description}
                </p>
              </article>
            );
          })}

          <article className="group rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-[#4ce346]/45 hover:bg-[#4ce346]/[0.07]">
            <div className="grid size-12 place-items-center rounded-xl bg-[#00daf3]/10 text-[#9cf0ff] transition group-hover:scale-105">
              <QrCode size={23} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-black text-[#d4e3ff]">
              Generate QR Access Code
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#c4c6cf]">
              Create a secure lab entry pass for approved facilities.
            </p>
            <button
              onClick={handleGenerateQr}
              disabled={isGeneratingQr}
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#4ce346]/55 px-5 text-sm font-black text-[#4ce346] transition hover:bg-[#4ce346]/10 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGeneratingQr ? (
                <>
                  <Loader2 className="animate-spin" size={17} aria-hidden="true" />
                  Generating
                </>
              ) : hasGeneratedQr ? (
                "Regenerate QR Pass"
              ) : (
                "Generate QR Access Code"
              )}
            </button>
          </article>
        </div>
      </section>

      <section className="rounded-xl border border-[#4ce346]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-[0_0_55px_rgba(76,227,70,0.08)] backdrop-blur-2xl sm:p-9">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              The QR Bridge
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl">
              FabLab / BioLab Entry
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#c4c6cf]">
              A visible bridge between BISpace approvals and physical facility
              access. Use this QR access module for controlled entry workflows,
              attendance records, and lab authorization checks.
            </p>
          </div>

          <div className="mx-auto w-full max-w-sm rounded-2xl border border-white/10 bg-[#e8fbff] p-5 text-[#001f24] shadow-2xl shadow-black/20">
            <AnimatePresence mode="wait">
              {hasGeneratedQr ? (
                <motion.div
                  key="qr"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="rounded-xl border border-[#001f24]/10 bg-white p-5"
                >
                  <div className="grid aspect-square grid-cols-5 gap-2">
                    {Array.from({ length: 25 }).map((_, index) => (
                      <div
                        key={index}
                        className={
                          [
                            0, 1, 2, 5, 7, 10, 11, 12, 14, 16, 18, 19, 21,
                            22, 24,
                          ].includes(index)
                            ? "rounded-sm bg-[#001f24]"
                            : "rounded-sm bg-[#bdf4ff]"
                        }
                      />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="grid aspect-square place-items-center rounded-xl border border-dashed border-[#001f24]/20 bg-white/70 p-8 text-center"
                >
                  <div>
                    <QrCode className="mx-auto text-[#004f58]" size={54} />
                    <p className="mt-4 text-sm font-black uppercase tracking-wider text-[#004f58]">
                      Generate pass to reveal QR
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-wider">
                  Student Lab Pass
                </p>
                <p className="mt-1 text-xs font-bold text-[#004f58]">
                  {hasGeneratedQr
                    ? "Temporary FabLab access ready"
                    : "Awaiting access generation"}
                </p>
              </div>
              <QrCode size={32} aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
