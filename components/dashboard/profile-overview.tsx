"use client";

import { FormEvent, useState } from "react";
import {
  BadgeCheck,
  Camera,
  Globe,
  Loader2,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

export type EditableProfileDetails = {
  phone: string;
  alternate_email: string;
  avatar_url: string;
  linkedin_url: string;
  website_url: string;
  bio: string;
};

type ProfileOverviewProps = {
  title: string;
  subtitle: string;
  fullName: string;
  email: string;
  role: string;
  avatarUrl?: string | null;
  details: EditableProfileDetails;
  highlights: {
    label: string;
    value: string;
  }[];
  profileFields: {
    label: string;
    value: string;
  }[];
};

export function ProfileOverview({
  title,
  subtitle,
  fullName,
  email,
  role,
  avatarUrl,
  details,
  highlights,
  profileFields,
}: ProfileOverviewProps) {
  const [form, setForm] = useState({
    full_name: fullName,
    ...details,
  });
  const [isSaving, setIsSaving] = useState(false);
  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const activeAvatarUrl = form.avatar_url || avatarUrl;

  function updateField(field: keyof typeof form, value: string) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSaving) {
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to update profile.");
      }

      toast.success("Profile updated", {
        description: "Your BISpace profile information has been saved.",
      });
    } catch (error) {
      toast.error("Profile update failed", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again in a moment.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Profile Center
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
              {subtitle}
            </p>
          </div>

          <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-3xl border border-[#9cf0ff]/30 bg-[#00daf3]/10 text-3xl font-black text-[#9cf0ff] shadow-[0_0_45px_rgba(0,218,243,0.15)]">
            {activeAvatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeAvatarUrl}
                alt={`${fullName} avatar`}
                className="size-full object-cover"
              />
            ) : (
              initials || <UserRound size={42} aria-hidden="true" />
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <article className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl">
          <UserRound className="text-[#9cf0ff]" size={25} aria-hidden="true" />
          <p className="mt-5 text-sm font-black uppercase tracking-[0.16em] text-[#c4c6cf]">
            Full Name
          </p>
          <p className="mt-3 text-2xl font-black text-white">
            {form.full_name || fullName}
          </p>
        </article>
        <article className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl">
          <Mail className="text-[#4ce346]" size={25} aria-hidden="true" />
          <p className="mt-5 text-sm font-black uppercase tracking-[0.16em] text-[#c4c6cf]">
            Email
          </p>
          <p className="mt-3 break-all text-lg font-black text-white">{email}</p>
        </article>
        <article className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl">
          <ShieldCheck className="text-[#9cf0ff]" size={25} aria-hidden="true" />
          <p className="mt-5 text-sm font-black uppercase tracking-[0.16em] text-[#c4c6cf]">
            Role
          </p>
          <p className="mt-3 text-2xl font-black capitalize text-white">
            {role}
          </p>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-xl border border-[#4ce346]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-[0_0_45px_rgba(76,227,70,0.08)] backdrop-blur-2xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
            Account Highlights
          </p>
          <div className="mt-6 space-y-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#041628]/60 p-4"
              >
                <p className="text-sm font-black text-[#9cf0ff]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={saveProfile}
          className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 backdrop-blur-2xl"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                Edit Profile
              </p>
              <h3 className="mt-2 text-2xl font-black text-white">
                Optional self-managed information
              </h3>
            </div>
            <BadgeCheck className="text-[#4ce346]" size={25} aria-hidden="true" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Full Name
              </span>
              <input
                value={form.full_name}
                onChange={(event) => updateField("full_name", event.target.value)}
                className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#c4c6cf]">
                <Phone size={15} aria-hidden="true" />
                Phone Number
              </span>
              <input
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="+213 ..."
                className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#c4c6cf]">
                <Mail size={15} aria-hidden="true" />
                Alternate Email
              </span>
              <input
                type="email"
                value={form.alternate_email}
                onChange={(event) =>
                  updateField("alternate_email", event.target.value)
                }
                placeholder="optional@email.com"
                className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#c4c6cf]">
                <Camera size={15} aria-hidden="true" />
                Profile Picture URL
              </span>
              <input
                value={form.avatar_url}
                onChange={(event) => updateField("avatar_url", event.target.value)}
                placeholder="https://..."
                className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#c4c6cf]">
                <Globe size={15} aria-hidden="true" />
                Social Link
              </span>
              <input
                value={form.linkedin_url}
                onChange={(event) =>
                  updateField("linkedin_url", event.target.value)
                }
                placeholder="LinkedIn or social profile"
                className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#c4c6cf]">
                <Globe size={15} aria-hidden="true" />
                Website / Portfolio
              </span>
              <input
                value={form.website_url}
                onChange={(event) =>
                  updateField("website_url", event.target.value)
                }
                placeholder="https://..."
                className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                Bio / Notes
              </span>
              <textarea
                rows={4}
                value={form.bio}
                onChange={(event) => updateField("bio", event.target.value)}
                placeholder="Add a short bio, academic interests, startup focus, or admin responsibilities..."
                className="w-full resize-none rounded-lg border border-white/10 bg-[#0a243d]/80 px-4 py-4 text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.22)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSaving ? (
              <Loader2 className="animate-spin" size={18} aria-hidden="true" />
            ) : (
              <Save size={18} aria-hidden="true" />
            )}
            {isSaving ? "Saving Profile" : "Save Profile"}
          </button>
        </form>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {profileFields.map((field) => (
          <div
            key={field.label}
            className="rounded-xl border border-white/10 bg-[#041628]/60 p-4"
          >
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#c4c6cf]">
              {field.label}
            </p>
            <p className="mt-3 text-sm font-semibold leading-6 text-white">
              {field.value}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
