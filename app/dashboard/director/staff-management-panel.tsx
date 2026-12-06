"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  MailPlus,
  ShieldCheck,
  UserCog,
  UsersRound,
} from "lucide-react";
import { toast } from "sonner";

type StaffRole = "Admin" | "Professor";

const staffProfiles = [
  {
    name: "Dr. Samir Kouadri",
    role: "Professor",
    status: "Profile completed by teacher",
    scope: "AI, data platforms, and startup mentoring",
    initials: "SK",
  },
  {
    name: "Nadia Bensalem",
    role: "Admin",
    status: "Admin profile completed",
    scope: "KYC workflow, Brevo notices, and approval queues",
    initials: "NB",
  },
  {
    name: "Pending Invite",
    role: "Professor",
    status: "Awaiting profile photo and teacher information",
    scope: "The staff member adds picture, bio, department, and expertise after accepting.",
    initials: "PI",
  },
] as const;

export function StaffManagementPanel() {
  const [emailAddress, setEmailAddress] = useState("");
  const [role, setRole] = useState<StaffRole>("Admin");
  const [isSendingInvitation, setIsSendingInvitation] = useState(false);

  async function sendInvitation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const email = emailAddress.trim();

    if (isSendingInvitation || !email) {
      return;
    }

    setIsSendingInvitation(true);

    try {
      const response = await fetch("/api/staff/invite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, role }),
      });

      const data = (await response.json()) as {
        error?: string;
        temporaryPassword?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to create staff account.");
      }

      setEmailAddress("");
      setRole("Admin");
      toast.success("Staff Account Created!", {
        description: data.temporaryPassword
          ? `Temporary password: ${data.temporaryPassword}`
          : "Ask the staff member to reset their password on first login.",
      });
    } catch (error) {
      toast.error("Staff invitation failed", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again or verify the email address.",
      });
    } finally {
      setIsSendingInvitation(false);
    }
  }

  return (
    <section className="rounded-xl border border-[#4ce346]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-[0_0_55px_rgba(76,227,70,0.08)] backdrop-blur-2xl sm:p-9">
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
            Staff Management
          </p>
          <h3 className="mt-6 text-3xl font-black leading-tight text-white">
            Invite admins and professors into BISpace
          </h3>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#c4c6cf]">
            The director controls secure invitations and role assignment. After
            accepting, each professor or admin completes their own profile
            picture, department, bio, expertise, and operational details.
          </p>

          <form
            onSubmit={sendInvitation}
            className="mt-8 rounded-xl border border-white/10 bg-[#041628]/70 p-5"
          >
            <div className="grid gap-5 md:grid-cols-[1fr_0.56fr]">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={emailAddress}
                  onChange={(event) => setEmailAddress(event.target.value)}
                  placeholder="teacher@univ-msila.dz"
                  className="h-13 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                  Role
                </span>
                <select
                  value={role}
                  onChange={(event) => setRole(event.target.value as StaffRole)}
                  className="h-13 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
                >
                  <option>Admin</option>
                  <option>Professor</option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSendingInvitation}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.22)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSendingInvitation ? (
                <Loader2 className="animate-spin" size={18} aria-hidden="true" />
              ) : (
                <MailPlus size={18} aria-hidden="true" />
              )}
              {isSendingInvitation ? "Sending Invitation" : "Send Invitation"}
            </button>
          </form>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#041628]/55 p-5">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                Staff Directory
              </p>
              <h4 className="mt-2 text-2xl font-black text-white">
                Managed profile completion
              </h4>
            </div>
            <UserCog className="text-[#4ce346]" size={26} aria-hidden="true" />
          </div>

          <div className="space-y-4">
            {staffProfiles.map((member) => (
              <article
                key={`${member.name}-${member.role}`}
                className="rounded-xl border border-white/10 bg-white/[0.045] p-4"
              >
                <div className="flex items-start gap-4">
                  <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-[#9cf0ff]/25 bg-[#00daf3]/10 text-sm font-black text-[#9cf0ff]">
                    {member.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h5 className="text-lg font-black text-[#d4e3ff]">
                          {member.name}
                        </h5>
                        <p className="mt-1 text-sm font-bold text-[#9cf0ff]">
                          {member.role}
                        </p>
                      </div>
                      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#4ce346]/25 bg-[#002501]/35 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        {member.name === "Pending Invite" ? "Pending" : "Active"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#c4c6cf]">
                      {member.scope}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#c4c6cf]">
                      <ShieldCheck size={15} aria-hidden="true" />
                      {member.status}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-[#9cf0ff]/15 bg-[#00daf3]/[0.06] p-4">
            <p className="flex items-center gap-2 text-sm font-black text-[#9cf0ff]">
              <UsersRound size={18} aria-hidden="true" />
              Profile ownership model
            </p>
            <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
              Directors manage invitations and role access. Staff members own
              their profile photo, biography, department, contact preferences,
              and teaching or admin service details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
