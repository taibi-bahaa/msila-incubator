import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CalendarDays,
  FlaskConical,
  Handshake,
  LayoutDashboard,
  LogOut,
  Menu,
  QrCode,
  Rocket,
  UserRound,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const navigation = [
  {
    label: "Dashboard",
    href: "/dashboard/student",
    icon: LayoutDashboard,
  },
  {
    label: "My Project (Decree 1275)",
    href: "/dashboard/student/project",
    icon: Rocket,
  },
  {
    label: "Training & Events",
    href: "/dashboard/student/training",
    icon: CalendarDays,
  },
  {
    label: "Lab Access (QR)",
    href: "/dashboard/student/lab-access",
    icon: QrCode,
  },
  {
    label: "Students Market",
    href: "/dashboard/student/market",
    icon: Handshake,
  },
  {
    label: "Student Profile",
    href: "/dashboard/student/profile",
    icon: UserRound,
  },
] as const;

async function signOut() {
  "use server";

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export default async function StudentDashboardLayout({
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
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const fullName =
    (profile as { full_name?: string | null } | null)?.full_name ??
    user.email ??
    "Student";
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
    <div className="min-h-screen bg-[#061b31] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(0,227,253,0.16),transparent_34%),radial-gradient(circle_at_20%_82%,rgba(76,227,70,0.08),transparent_30%)]" />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-[#041628]/95 p-6 backdrop-blur-xl lg:block">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-[#00daf3] to-[#9cf0ff] text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.26)]">
            <FlaskConical size={22} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-lg font-black text-[#d4e3ff]">
              BISpace
            </span>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#9cf0ff]">
              Student Portal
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
                className="group flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-bold text-[#c4c6cf] transition hover:border-[#9cf0ff]/25 hover:bg-white/[0.055] hover:text-[#9cf0ff]"
              >
                <Icon
                  className="text-[#9cf0ff] transition group-hover:scale-105"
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
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#061b31]/75 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
                Student Dashboard
              </p>
              <h1 className="mt-1 text-xl font-black text-[#e0e3e5]">
                M&apos;sila University Business Incubator
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-white">{fullName}</p>
                <p className="text-xs text-[#c4c6cf]">{user.email}</p>
              </div>
              <div className="grid size-11 place-items-center overflow-hidden rounded-full border border-[#9cf0ff]/30 bg-white/[0.06] text-sm font-black text-[#9cf0ff]">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={`${fullName} avatar`}
                    className="size-full object-cover"
                  />
                ) : (
                  initials || "ST"
                )}
              </div>
              <form action={signOut}>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 text-sm font-black text-white transition hover:border-[#9cf0ff]/40 hover:bg-[#9cf0ff]/10"
                >
                  <LogOut size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </form>
            </div>
          </div>

          <details className="group mt-4 lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-2xl border border-white/10 bg-white/[0.055] px-4 text-sm font-black text-[#d4e3ff] transition hover:border-[#9cf0ff]/35">
              <span className="inline-flex items-center gap-2">
                <Menu size={17} className="text-[#9cf0ff]" aria-hidden="true" />
                Portal Menu
              </span>
              <span className="text-xs uppercase tracking-wider text-[#9cf0ff] group-open:hidden">
                Open
              </span>
              <span className="hidden text-xs uppercase tracking-wider text-[#9cf0ff] group-open:inline">
                Close
              </span>
            </summary>
            <nav className="mt-3 grid gap-2 rounded-2xl border border-white/10 bg-[#041628]/95 p-3">
              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold text-[#c4c6cf] transition hover:bg-white/[0.055] hover:text-[#9cf0ff]"
                  >
                    <Icon size={17} className="text-[#9cf0ff]" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </details>
        </header>

        <div className="px-5 py-8 sm:px-8 lg:px-10">{children}</div>
      </div>
    </div>
  );
}
