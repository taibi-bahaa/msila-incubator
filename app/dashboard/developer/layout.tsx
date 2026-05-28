import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Bug,
  Code2,
  DatabaseZap,
  LogOut,
  ServerCog,
  Terminal,
  UserRoundSearch,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const navigation = [
  {
    label: "System Logs",
    href: "/dashboard/developer",
    icon: Terminal,
  },
  {
    label: "Bug Reports",
    href: "/dashboard/developer/bug-reports",
    icon: Bug,
  },
  {
    label: "Database Health",
    href: "/dashboard/developer/database-health",
    icon: DatabaseZap,
  },
  {
    label: "Accounts",
    href: "/dashboard/developer/accounts",
    icon: UserRoundSearch,
  },
] as const;

async function signOut() {
  "use server";

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export default async function DeveloperDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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

  const role = (profile as { role?: string | null } | null)?.role;

  if (role !== "developer") {
    redirect("/login");
  }

  const fullName =
    (profile as { full_name?: string | null } | null)?.full_name ??
    user.email ??
    "Developer";
  const avatarUrl =
    typeof user.user_metadata.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : null;
  const initials = fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#02070d] font-mono text-[#d7f9ff]">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(156,240,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(156,240,255,0.035)_1px,transparent_1px)] bg-[size:34px_34px]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(0,218,243,0.12),transparent_32%),radial-gradient(circle_at_18%_82%,rgba(76,227,70,0.08),transparent_28%)]" />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-[#9cf0ff]/15 bg-[#02070d]/95 p-6 backdrop-blur-xl lg:block">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl border border-[#4ce346]/30 bg-[#002501]/40 text-[#4ce346] shadow-[0_0_24px_rgba(76,227,70,0.18)]">
            <Code2 size={22} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-lg font-black text-[#d7f9ff]">
              BISpace
            </span>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#4ce346]">
              Developer Console
            </span>
          </span>
        </Link>

        <nav className="mt-10 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-bold text-[#9fb7bd] transition hover:border-[#4ce346]/30 hover:bg-[#4ce346]/[0.06] hover:text-[#4ce346]"
              >
                <Icon
                  className="text-[#9cf0ff] transition group-hover:text-[#4ce346]"
                  size={19}
                  aria-hidden="true"
                />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="relative z-10 lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-[#9cf0ff]/15 bg-[#02070d]/80 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
                Developer Console
              </p>
              <h1 className="mt-1 text-xl font-black text-[#d7f9ff]">
                System observability and technical response
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-white">{fullName}</p>
                <p className="text-xs text-[#9fb7bd]">{user.email}</p>
              </div>
              <div className="grid size-11 place-items-center overflow-hidden rounded-full border border-[#4ce346]/30 bg-[#002501]/35 text-sm font-black text-[#4ce346]">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={`${fullName} avatar`}
                    className="size-full object-cover"
                  />
                ) : (
                  initials || "DV"
                )}
              </div>
              <form action={signOut}>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#9cf0ff]/15 bg-white/[0.035] px-4 text-sm font-black text-[#d7f9ff] transition hover:border-[#4ce346]/40 hover:bg-[#4ce346]/10"
                >
                  <LogOut size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </form>
            </div>
          </div>
        </header>

        <div className="px-5 py-8 sm:px-8 lg:px-10">
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#4ce346]/20 bg-[#002501]/20 px-4 py-3 text-xs font-bold text-[#4ce346]">
            <ServerCog size={16} aria-hidden="true" />
            runtime: next-app-router - supabase:ssr - realtime:enabled
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
