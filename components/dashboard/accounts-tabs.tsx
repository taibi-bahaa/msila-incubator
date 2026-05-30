"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, UserRoundSearch, UsersRound } from "lucide-react";

export type AccountRecord = {
  id: string;
  full_name: string | null;
  role: string | null;
  avatar_url: string | null;
  phone?: string | null;
  alternate_email?: string | null;
  linkedin_url?: string | null;
  website_url?: string | null;
  bio?: string | null;
};

const roleTabs = [
  { label: "Students", value: "student" },
  { label: "Professors", value: "professor" },
  { label: "Admins", value: "admin" },
  { label: "Directors", value: "director" },
  { label: "Developers", value: "developer" },
] as const;

type AccountsTabsProps = {
  accounts: AccountRecord[];
  title: string;
  description: string;
  consoleMode?: boolean;
};

export function AccountsTabs({
  accounts,
  title,
  description,
  consoleMode = false,
}: AccountsTabsProps) {
  const [activeRole, setActiveRole] =
    useState<(typeof roleTabs)[number]["value"]>("student");
  const visibleAccounts = useMemo(
    () => accounts.filter((account) => account.role === activeRole),
    [accounts, activeRole],
  );

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section
        className={`overflow-hidden rounded-xl border p-7 shadow-2xl backdrop-blur-2xl sm:p-9 ${
          consoleMode
            ? "border-[#4ce346]/20 bg-[#020b12]/90 shadow-black/20"
            : "border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] shadow-black/15"
        }`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p
              className={`inline-flex rounded-full border px-4 py-1.5 text-xs font-black uppercase tracking-wider ${
                consoleMode
                  ? "border-[#4ce346]/30 bg-[#002501]/35 text-[#4ce346]"
                  : "border-[#4ce346]/30 bg-[#002501]/35 text-[#4ce346]"
              }`}
            >
              Accounts Registry
            </p>
            <h2
              className={`mt-6 text-3xl font-black leading-tight sm:text-5xl ${
                consoleMode ? "text-[#d7f9ff]" : "text-white"
              }`}
            >
              {title}
            </h2>
            <p
              className={`mt-5 max-w-2xl text-base leading-8 ${
                consoleMode ? "text-[#9fb7bd]" : "text-[#c4c6cf]"
              }`}
            >
              {description}
            </p>
          </div>

          <div
            className={`grid size-24 shrink-0 place-items-center rounded-2xl border ${
              consoleMode
                ? "border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346]"
                : "border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff]"
            }`}
          >
            <UserRoundSearch size={42} strokeWidth={1.8} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section
        className={`rounded-xl border p-5 backdrop-blur-2xl ${
          consoleMode
            ? "border-[#9cf0ff]/15 bg-[#020b12]/90"
            : "border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055]"
        }`}
      >
        <div className="flex flex-wrap gap-3">
          {roleTabs.map((tab) => {
            const count = accounts.filter(
              (account) => account.role === tab.value,
            ).length;
            const isActive = activeRole === tab.value;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveRole(tab.value)}
                className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-black transition ${
                  isActive
                    ? "border-[#4ce346]/55 bg-[#4ce346]/10 text-[#4ce346]"
                    : consoleMode
                      ? "border-[#9cf0ff]/15 bg-white/[0.025] text-[#9fb7bd] hover:border-[#4ce346]/35 hover:text-[#4ce346]"
                      : "border-white/10 bg-white/[0.045] text-[#c4c6cf] hover:border-[#9cf0ff]/30 hover:text-[#9cf0ff]"
                }`}
              >
                {tab.label}
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-xs">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleAccounts.length > 0 ? (
          visibleAccounts.map((account) => {
            const fullName = account.full_name ?? "Unnamed account";
            const initials = fullName
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={account.id}
                className={`rounded-xl border p-5 backdrop-blur-2xl transition hover:-translate-y-1 ${
                  consoleMode
                    ? "border-[#9cf0ff]/15 bg-[#020b12]/90 hover:border-[#4ce346]/35"
                    : "border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] hover:border-[#9cf0ff]/35"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl border text-sm font-black ${
                      consoleMode
                        ? "border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346]"
                        : "border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff]"
                    }`}
                  >
                    {account.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={account.avatar_url}
                        alt={`${fullName} avatar`}
                        className="size-full object-cover"
                      />
                    ) : (
                      initials || <UsersRound size={22} aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3
                      className={`text-lg font-black ${
                        consoleMode ? "text-[#d7f9ff]" : "text-white"
                      }`}
                    >
                      {fullName}
                    </h3>
                    <p
                      className={`mt-1 text-sm font-bold capitalize ${
                        consoleMode ? "text-[#4ce346]" : "text-[#9cf0ff]"
                      }`}
                    >
                      {account.role ?? "unassigned"}
                    </p>
                    <p
                      className={`mt-3 break-all text-xs font-semibold ${
                        consoleMode ? "text-[#9fb7bd]" : "text-[#c4c6cf]"
                      }`}
                    >
                      Account ID: {account.id}
                    </p>
                    {account.bio ? (
                      <p
                        className={`mt-3 line-clamp-3 text-sm leading-6 ${
                          consoleMode ? "text-[#9fb7bd]" : "text-[#c4c6cf]"
                        }`}
                      >
                        {account.bio}
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <p
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-black uppercase tracking-wider ${
                      consoleMode
                        ? "border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346]"
                        : "border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346]"
                    }`}
                  >
                    <BadgeCheck size={14} aria-hidden="true" />
                    Profile row active
                  </p>
                  {account.alternate_email ? (
                    <p
                      className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                        consoleMode
                          ? "border-[#9cf0ff]/15 text-[#9fb7bd]"
                          : "border-white/10 text-[#c4c6cf]"
                      }`}
                    >
                      {account.alternate_email}
                    </p>
                  ) : null}
                  {account.phone ? (
                    <p
                      className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                        consoleMode
                          ? "border-[#9cf0ff]/15 text-[#9fb7bd]"
                          : "border-white/10 text-[#c4c6cf]"
                      }`}
                    >
                      {account.phone}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })
        ) : (
          <div
            className={`rounded-xl border p-8 text-center md:col-span-2 xl:col-span-3 ${
              consoleMode
                ? "border-[#4ce346]/20 bg-[#002501]/20"
                : "border-[#4ce346]/20 bg-[#041628]/70"
            }`}
          >
            <UsersRound
              className="mx-auto text-[#4ce346]"
              size={36}
              aria-hidden="true"
            />
            <p
              className={`mt-4 text-lg font-black ${
                consoleMode ? "text-[#d7f9ff]" : "text-white"
              }`}
            >
              No {roleTabs.find((tab) => tab.value === activeRole)?.label} yet.
            </p>
            <p
              className={`mx-auto mt-2 max-w-xl text-sm leading-6 ${
                consoleMode ? "text-[#9fb7bd]" : "text-[#c4c6cf]"
              }`}
            >
              Accounts will appear in this tab as soon as their profile row is
              created with the matching role.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
