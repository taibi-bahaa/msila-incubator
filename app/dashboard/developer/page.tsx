import { redirect } from "next/navigation";
import {
  Activity,
  Bug,
  CheckCircle2,
  Clock3,
  DatabaseZap,
  RadioTower,
  ServerCog,
  Terminal,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

type Profile = {
  role?: string | null;
};

type TechnicalTicket = {
  id: string;
  visitor_name: string | null;
  topic: string | null;
  status: string | null;
  created_at: string | null;
};

const healthMetrics = [
  {
    label: "Server Uptime",
    value: "99.9%",
    detail: "Vercel edge and app runtime nominal",
    icon: ServerCog,
  },
  {
    label: "API Latency",
    value: "118ms",
    detail: "Median response across public routes",
    icon: Activity,
  },
  {
    label: "Active WebSockets",
    value: "24",
    detail: "Realtime support and dashboard channels",
    icon: RadioTower,
  },
] as const;

const logs = [
  "[10:14:02] auth.gateway role-map loaded: student/admin/professor/director/developer",
  "[10:14:08] supabase.realtime support_tickets channel heartbeat ok",
  "[10:14:16] storage.kyc-documents signed-url policy reachable",
  "[10:14:27] pwa.worker build artifact generated during production compile",
] as const;

function formatDateTime(value: string | null) {
  if (!value) {
    return "Time unavailable";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function normalizeTickets(rows: unknown[] | null): TechnicalTicket[] {
  if (!rows) {
    return [];
  }

  return rows.map((row) => {
    const ticket = row as Partial<TechnicalTicket> & { id?: string | number };

    return {
      id: String(ticket.id ?? crypto.randomUUID()),
      visitor_name: ticket.visitor_name ?? null,
      topic: ticket.topic ?? null,
      status: ticket.status ?? null,
      created_at: ticket.created_at ?? null,
    };
  });
}

async function getDeveloperContext() {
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

  if ((profile as Profile | null)?.role !== "developer") {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("support_tickets")
    .select("id, visitor_name, topic, status, created_at")
    .eq("topic", "Technical Issue")
    .order("created_at", { ascending: false });

  return {
    tickets: normalizeTickets(data),
    hasTicketError: Boolean(error),
    ticketErrorMessage: error?.message ?? null,
  };
}

export default async function DeveloperDashboardPage() {
  const { tickets, hasTicketError, ticketErrorMessage } =
    await getDeveloperContext();

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="overflow-hidden rounded-xl border border-[#4ce346]/20 bg-[#020b12]/90 p-7 shadow-[0_0_55px_rgba(76,227,70,0.08)] backdrop-blur-2xl sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              root@bispace-console
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-[#d7f9ff] sm:text-5xl">
              System Logs
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#9fb7bd]">
              High-contrast operations console for runtime health, bug triage,
              realtime support channels, and Supabase database visibility.
            </p>
          </div>

          <div className="grid size-24 shrink-0 place-items-center rounded-2xl border border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346] shadow-[0_0_40px_rgba(76,227,70,0.14)]">
            <Terminal size={42} strokeWidth={1.8} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-xl border border-[#9cf0ff]/15 bg-[#020b12]/90 p-6 shadow-2xl shadow-black/20">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
                Live Console
              </p>
              <h3 className="mt-2 text-2xl font-black text-[#d7f9ff]">
                Runtime event stream
              </h3>
            </div>
            <span className="rounded-full border border-[#4ce346]/25 bg-[#002501]/35 px-3 py-1 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Online
            </span>
          </div>

          <div className="rounded-xl border border-[#4ce346]/20 bg-black/50 p-4">
            <div className="mb-4 flex items-center gap-2 border-b border-[#4ce346]/15 pb-3">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-yellow-300" />
              <span className="size-3 rounded-full bg-[#4ce346]" />
              <span className="ml-2 text-xs font-bold text-[#9fb7bd]">
                /var/log/bispace/platform.log
              </span>
            </div>
            <div className="space-y-3">
              {logs.map((log) => (
                <p key={log} className="text-sm leading-6 text-[#d7f9ff]">
                  <span className="text-[#4ce346]">$</span>{" "}
                  <code>{log}</code>
                </p>
              ))}
            </div>
          </div>
        </div>

        <section className="grid gap-5">
          {healthMetrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <article
                key={metric.label}
                className="rounded-xl border border-[#9cf0ff]/15 bg-[#020b12]/90 p-6 transition hover:-translate-y-1 hover:border-[#4ce346]/35"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="grid size-12 place-items-center rounded-xl border border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346]">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <CheckCircle2
                    className="text-[#4ce346]"
                    size={22}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-5 text-sm font-black uppercase tracking-[0.16em] text-[#9fb7bd]">
                  {metric.label}
                </p>
                <p className="mt-3 text-3xl font-black text-[#d7f9ff]">
                  {metric.value}
                </p>
                <p className="mt-3 text-sm leading-6 text-[#9fb7bd]">
                  {metric.detail}
                </p>
              </article>
            );
          })}
        </section>
      </section>

      <section className="rounded-xl border border-[#9cf0ff]/15 bg-[#020b12]/90 p-6 shadow-2xl shadow-black/20 sm:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4ce346]">
              Bug Reports & Technical Tickets
            </p>
            <h3 className="mt-2 text-2xl font-black text-[#d7f9ff]">
              Support tickets where topic = Technical Issue
            </h3>
          </div>
          <Bug className="text-[#4ce346]" size={26} aria-hidden="true" />
        </div>

        {hasTicketError ? (
          <div className="rounded-xl border border-red-300/20 bg-red-400/10 p-5 text-sm font-semibold leading-6 text-red-100">
            Could not load technical tickets: {ticketErrorMessage}
          </div>
        ) : tickets.length === 0 ? (
          <div className="rounded-xl border border-[#4ce346]/20 bg-[#002501]/20 p-8 text-center">
            <DatabaseZap
              className="mx-auto text-[#4ce346]"
              size={34}
              aria-hidden="true"
            />
            <p className="mt-4 text-lg font-black text-[#d7f9ff]">
              No technical tickets are open.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#9fb7bd]">
              Visitor reports from the hybrid support widget with the Technical
              Issue topic will be listed here for developer triage.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-y-3 text-left">
              <thead>
                <tr className="text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                  <th className="px-4 py-2">Ticket ID</th>
                  <th className="px-4 py-2">Reporter</th>
                  <th className="px-4 py-2">Topic</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Created</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="bg-black/40">
                    <td className="rounded-l-xl border-y border-l border-[#9cf0ff]/15 px-4 py-5 text-sm font-black text-[#9cf0ff]">
                      #{ticket.id}
                    </td>
                    <td className="border-y border-[#9cf0ff]/15 px-4 py-5 text-sm font-semibold text-[#d7f9ff]">
                      {ticket.visitor_name ?? "Unknown visitor"}
                    </td>
                    <td className="border-y border-[#9cf0ff]/15 px-4 py-5 text-sm font-semibold text-[#d7f9ff]">
                      {ticket.topic ?? "Technical Issue"}
                    </td>
                    <td className="border-y border-[#9cf0ff]/15 px-4 py-5">
                      <span className="inline-flex rounded-full border border-[#4ce346]/25 bg-[#002501]/35 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
                        {ticket.status ?? "open"}
                      </span>
                    </td>
                    <td className="rounded-r-xl border-y border-r border-[#9cf0ff]/15 px-4 py-5 text-sm font-semibold text-[#9fb7bd]">
                      <span className="inline-flex items-center gap-2">
                        <Clock3 size={15} aria-hidden="true" />
                        {formatDateTime(ticket.created_at)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
