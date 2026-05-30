"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  DatabaseZap,
  ExternalLink,
  Headphones,
  Loader2,
  Mail,
  MessageSquareText,
  Send,
  ShieldCheck,
  UsersRound,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

type KycProject = {
  id: string;
  applicant_full_name: string | null;
  department: string | null;
  university_email: string | null;
  student_id_path: string | null;
  selfie_path: string | null;
};

type AdminStats = {
  totalUsers: number;
  activeStartups: number;
  pendingApprovals: number;
};

type SupportTicket = {
  id: string;
  visitor_name: string | null;
  topic: string | null;
  status?: string | null;
  created_at: string | null;
};

type TicketMessage = {
  id: string;
  ticket_id: string;
  sender_role: "visitor" | "admin";
  content: string;
  created_at: string | null;
};

function formatCount(count: number | null | undefined) {
  return new Intl.NumberFormat("en-US").format(count ?? 0);
}

function normalizeApplications(rows: unknown[] | null): KycProject[] {
  if (!rows) {
    return [];
  }

  return rows.map((row) => {
    const project = row as Partial<KycProject> & { id?: string | number };

    return {
      id: String(project.id ?? crypto.randomUUID()),
      applicant_full_name: project.applicant_full_name ?? null,
      department: project.department ?? null,
      university_email: project.university_email ?? null,
      student_id_path: project.student_id_path ?? null,
      selfie_path: project.selfie_path ?? null,
    };
  });
}

function normalizeTickets(rows: unknown[] | null): SupportTicket[] {
  if (!rows) {
    return [];
  }

  return rows.map((row) => {
    const ticket = row as Partial<SupportTicket> & { id?: string | number };

    return {
      id: String(ticket.id ?? crypto.randomUUID()),
      visitor_name: ticket.visitor_name ?? null,
      topic: ticket.topic ?? null,
      created_at: ticket.created_at ?? null,
    };
  });
}

function normalizeTicketRecord(record: Record<string, unknown>): SupportTicket {
  return {
    id: String(record.id ?? crypto.randomUUID()),
    visitor_name:
      typeof record.visitor_name === "string" ? record.visitor_name : null,
    topic: typeof record.topic === "string" ? record.topic : null,
    status: typeof record.status === "string" ? record.status : null,
    created_at:
      typeof record.created_at === "string" ? record.created_at : null,
  };
}

function normalizeTicketMessage(record: Record<string, unknown>): TicketMessage {
  return {
    id: String(record.id ?? crypto.randomUUID()),
    ticket_id: String(record.ticket_id ?? ""),
    sender_role: record.sender_role === "admin" ? "admin" : "visitor",
    content:
      typeof record.content === "string"
        ? record.content
        : "Message content unavailable.",
    created_at:
      typeof record.created_at === "string" ? record.created_at : null,
  };
}

function getPayloadRecord(payload: unknown) {
  return (payload as { new?: Record<string, unknown> }).new;
}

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

export default function AdminDashboardPage() {
  const supabase = useMemo(() => createClient(), []);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [applications, setApplications] = useState<KycProject[]>([]);
  const [openTickets, setOpenTickets] = useState<SupportTicket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(
    null,
  );
  const [ticketMessages, setTicketMessages] = useState<TicketMessage[]>([]);
  const [supportMessage, setSupportMessage] = useState("");
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activeStartups: 0,
    pendingApprovals: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSupportLoading, setIsSupportLoading] = useState(true);
  const [isMessagesLoading, setIsMessagesLoading] = useState(false);
  const [isSendingSupportMessage, setIsSendingSupportMessage] = useState(false);
  const [isResolvingTicket, setIsResolvingTicket] = useState(false);
  const [approvingId, setApprovingId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadAdminDashboard() {
      setIsLoading(true);

      const [
        usersResult,
        activeStartupsResult,
        pendingApprovalsResult,
        applicationsResult,
        ticketsResult,
      ] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase
          .from("projects")
          .select("id", { count: "exact", head: true })
          .eq("status", "active"),
        supabase
          .from("projects")
          .select("id", { count: "exact", head: true })
          .eq("status", "pending_kyc"),
        supabase
          .from("projects")
          .select(
            "id, applicant_full_name, department, university_email, student_id_path, selfie_path",
          )
          .eq("status", "pending_kyc")
          .order("created_at", { ascending: false }),
        supabase
          .from("support_tickets")
          .select("id, visitor_name, topic, created_at")
          .eq("status", "open")
          .order("created_at", { ascending: false }),
      ]);

      if (!isMounted) {
        return;
      }

      if (applicationsResult.error) {
        toast.error("Unable to load KYC queue", {
          description: applicationsResult.error.message,
        });
      }

      if (ticketsResult.error) {
        toast.error("Unable to load support tickets", {
          description: ticketsResult.error.message,
        });
      }

      setStats({
        totalUsers: usersResult.count ?? 0,
        activeStartups: activeStartupsResult.count ?? 0,
        pendingApprovals: pendingApprovalsResult.count ?? 0,
      });
      setApplications(normalizeApplications(applicationsResult.data));
      setOpenTickets(normalizeTickets(ticketsResult.data));
      setIsLoading(false);
      setIsSupportLoading(false);
    }

    loadAdminDashboard();

    return () => {
      isMounted = false;
    };
  }, [supabase]);

  useEffect(() => {
    const channel = supabase
      .channel("admin-open-support-tickets")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "support_tickets",
        },
        (payload) => {
          const record = getPayloadRecord(payload);

          if (!record) {
            return;
          }

          const incomingTicket = normalizeTicketRecord(record);

          if (incomingTicket.status && incomingTicket.status !== "open") {
            return;
          }

          setOpenTickets((currentTickets) => {
            if (
              currentTickets.some((ticket) => ticket.id === incomingTicket.id)
            ) {
              return currentTickets;
            }

            return [incomingTicket, ...currentTickets];
          });
          toast.success("New support ticket", {
            description: `${incomingTicket.visitor_name ?? "A visitor"} opened a ${incomingTicket.topic ?? "support"} ticket.`,
          });
        },
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "support_tickets",
        },
        (payload) => {
          const record = getPayloadRecord(payload);

          if (!record) {
            return;
          }

          const updatedTicket = normalizeTicketRecord(record);

          if (updatedTicket.status !== "open") {
            setOpenTickets((currentTickets) =>
              currentTickets.filter((ticket) => ticket.id !== updatedTicket.id),
            );

            if (selectedTicket?.id === updatedTicket.id) {
              setSelectedTicket(null);
              setTicketMessages([]);
            }
          }
        },
      )
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR") {
          toast.error("Support ticket feed interrupted", {
            description: "Refresh the dashboard if new tickets do not appear.",
          });
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedTicket?.id, supabase]);

  useEffect(() => {
    if (!selectedTicket) {
      return;
    }

    let isMounted = true;
    const ticketId = selectedTicket.id;

    async function loadTicketMessages() {
      setIsMessagesLoading(true);

      const { data, error } = await supabase
        .from("ticket_messages")
        .select("id, ticket_id, sender_role, content, created_at")
        .eq("ticket_id", ticketId)
        .order("created_at", { ascending: true });

      if (!isMounted) {
        return;
      }

      if (error) {
        toast.error("Unable to load ticket messages", {
          description: error.message,
        });
        setTicketMessages([]);
      } else {
        setTicketMessages(
          (data ?? []).map((message) =>
            normalizeTicketMessage(message as Record<string, unknown>),
          ),
        );
      }

      setIsMessagesLoading(false);
    }

    loadTicketMessages();

    const channel = supabase
      .channel(`admin-support-ticket-${ticketId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "ticket_messages",
          filter: `ticket_id=eq.${ticketId}`,
        },
        (payload) => {
          const record = getPayloadRecord(payload);

          if (!record) {
            return;
          }

          const incomingMessage = normalizeTicketMessage(record);

          setTicketMessages((currentMessages) => {
            if (
              currentMessages.some(
                (message) => message.id === incomingMessage.id,
              )
            ) {
              return currentMessages;
            }

            return [...currentMessages, incomingMessage];
          });
        },
      )
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR") {
          toast.error("Support realtime interrupted", {
            description: "New messages may require refreshing the dashboard.",
          });
        }
      });

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [selectedTicket, supabase]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [ticketMessages]);

  const statCards = [
    {
      label: "Total Users",
      value: formatCount(stats.totalUsers),
      icon: UsersRound,
      accent: "text-[#9cf0ff]",
    },
    {
      label: "Active Startups",
      value: formatCount(stats.activeStartups),
      icon: DatabaseZap,
      accent: "text-[#4ce346]",
    },
    {
      label: "Pending Approvals",
      value: formatCount(stats.pendingApprovals),
      icon: BadgeCheck,
      accent: "text-[#9cf0ff]",
    },
    {
      label: "System Health",
      value: "Operational",
      icon: ShieldCheck,
      accent: "text-[#4ce346]",
    },
  ];

  async function openKycDocument(path: string | null, label: string) {
    if (!path) {
      toast.error(`${label} unavailable`, {
        description: "This application does not include an uploaded file path.",
      });
      return;
    }

    const { data, error } = await supabase.storage
      .from("kyc-documents")
      .createSignedUrl(path, 60 * 5);

    if (data?.signedUrl) {
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const { data: publicData } = supabase.storage
      .from("kyc-documents")
      .getPublicUrl(path);

    if (publicData.publicUrl) {
      window.open(publicData.publicUrl, "_blank", "noopener,noreferrer");
      return;
    }

    toast.error(`Unable to open ${label}`, {
      description: error?.message ?? "Supabase did not return a usable URL.",
    });
  }

  async function approveApplication(projectId: string) {
    setApprovingId(projectId);

    const { error } = await supabase
      .from("projects")
      .update({ status: "approved" })
      .eq("id", projectId);

    if (error) {
      toast.error("Approval failed", {
        description: error.message,
      });
      setApprovingId(null);
      return;
    }

    setApplications((current) =>
      current.filter((application) => application.id !== projectId),
    );
    setStats((current) => ({
      ...current,
      pendingApprovals: Math.max(0, current.pendingApprovals - 1),
    }));
    setApprovingId(null);
    toast.success("Student Approved", {
      description: "Status updated and welcome email queued.",
    });
  }

  async function sendSupportMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = supportMessage.trim();

    if (!selectedTicket || !trimmedMessage || isSendingSupportMessage) {
      return;
    }

    setIsSendingSupportMessage(true);

    const { data, error } = await supabase
      .from("ticket_messages")
      .insert({
        ticket_id: selectedTicket.id,
        sender_role: "admin",
        content: trimmedMessage,
      })
      .select("id, ticket_id, sender_role, content, created_at")
      .single();

    if (error) {
      toast.error("Message not sent", {
        description: error.message,
      });
      setIsSendingSupportMessage(false);
      return;
    }

    if (data) {
      const sentMessage = normalizeTicketMessage(
        data as Record<string, unknown>,
      );

      setTicketMessages((currentMessages) => {
        if (currentMessages.some((message) => message.id === sentMessage.id)) {
          return currentMessages;
        }

        return [...currentMessages, sentMessage];
      });
    }

    setSupportMessage("");
    setIsSendingSupportMessage(false);
  }

  async function resolveSelectedTicket() {
    if (!selectedTicket || isResolvingTicket) {
      return;
    }

    setIsResolvingTicket(true);

    const { error } = await supabase
      .from("support_tickets")
      .update({ status: "resolved" })
      .eq("id", selectedTicket.id);

    if (error) {
      toast.error("Unable to resolve ticket", {
        description: error.message,
      });
      setIsResolvingTicket(false);
      return;
    }

    setOpenTickets((currentTickets) =>
      currentTickets.filter((ticket) => ticket.id !== selectedTicket.id),
    );
    setSelectedTicket(null);
    setTicketMessages([]);
    setSupportMessage("");
    setIsResolvingTicket(false);
    toast.success("Ticket resolved", {
      description: "The support conversation has been closed.",
    });
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8">
      <section className="overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-2xl shadow-black/15 backdrop-blur-2xl sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Ecosystem Overview
            </p>
            <h2 className="mt-6 text-3xl font-black leading-tight text-white sm:text-5xl">
              Incubator Command Center
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#c4c6cf]">
              Monitor startup activity, student identity approvals,
              communication workflows, and governance signals from one secure
              administrator gateway.
            </p>
          </div>

          <div className="grid size-24 shrink-0 place-items-center rounded-2xl border border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff] shadow-[0_0_40px_rgba(0,218,243,0.14)]">
            <ShieldCheck size={42} strokeWidth={1.8} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] p-6 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-[#9cf0ff]/35"
            >
              <div className="flex items-center justify-between gap-4">
                <div
                  className={`grid size-12 place-items-center rounded-xl bg-white/[0.055] ${stat.accent}`}
                >
                  <Icon size={24} aria-hidden="true" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#c4c6cf]">
                  Live
                </span>
              </div>
              <p className="mt-6 text-sm font-black uppercase tracking-[0.16em] text-[#c4c6cf]">
                {stat.label}
              </p>
              <p className="mt-3 text-3xl font-black text-white">
                {stat.value}
              </p>
            </article>
          );
        })}
      </section>

      <section className="rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-6 shadow-2xl shadow-black/10 backdrop-blur-2xl sm:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
              Student Approval Queue (KYC)
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              Pending identity verification
            </h3>
          </div>
          <span className="w-fit rounded-full border border-[#9cf0ff]/25 bg-[#00daf3]/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#9cf0ff]">
            {isLoading
              ? "Loading records"
              : `${applications.length} records awaiting action`}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-separate border-spacing-y-3 text-left">
            <thead>
              <tr className="text-xs font-black uppercase tracking-[0.16em] text-[#9cf0ff]">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Department</th>
                <th className="px-4 py-2">University Email</th>
                <th className="px-4 py-2">Student ID</th>
                <th className="px-4 py-2">Verification Selfie</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="rounded-xl border border-white/10 bg-[#041628]/70 px-4 py-8 text-center"
                  >
                    <Loader2
                      className="mx-auto animate-spin text-[#9cf0ff]"
                      size={28}
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-bold text-[#c4c6cf]">
                      Loading the real KYC queue from Supabase...
                    </p>
                  </td>
                </tr>
              ) : applications.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="rounded-xl border border-[#4ce346]/20 bg-[#041628]/70 px-4 py-10 text-center"
                  >
                    <CheckCircle2
                      className="mx-auto text-[#4ce346]"
                      size={34}
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-lg font-black text-white">
                      No KYC applications are waiting.
                    </p>
                    <p className="mt-2 text-sm text-[#c4c6cf]">
                      New student submissions from the public application form
                      will appear here automatically.
                    </p>
                  </td>
                </tr>
              ) : (
                <AnimatePresence initial={false}>
                  {applications.map((application) => (
                    <motion.tr
                      key={application.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, y: -8 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="bg-[#041628]/70"
                    >
                      <td className="rounded-l-xl border-y border-l border-white/10 px-4 py-5">
                        <p className="font-black text-white">
                          {application.applicant_full_name ?? "Unnamed applicant"}
                        </p>
                        <p className="mt-1 text-xs text-[#c4c6cf]">
                          Applicant profile pending
                        </p>
                      </td>
                      <td className="border-y border-white/10 px-4 py-5 text-sm font-semibold text-[#d4e3ff]">
                        {application.department ?? "Not provided"}
                      </td>
                      <td className="border-y border-white/10 px-4 py-5 text-sm font-semibold text-[#d4e3ff]">
                        {application.university_email ?? "Not provided"}
                      </td>
                      <td className="border-y border-white/10 px-4 py-5">
                        <button
                          type="button"
                          onClick={() =>
                            openKycDocument(
                              application.student_id_path,
                              "Student ID",
                            )
                          }
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-[#9cf0ff]/30 bg-[#00daf3]/10 px-4 text-xs font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/20"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          View Document
                        </button>
                      </td>
                      <td className="border-y border-white/10 px-4 py-5">
                        <button
                          type="button"
                          onClick={() =>
                            openKycDocument(application.selfie_path, "Selfie")
                          }
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 text-xs font-black text-[#c4c6cf] transition hover:border-[#9cf0ff]/30 hover:text-white"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          View Image
                        </button>
                      </td>
                      <td className="rounded-r-xl border-y border-r border-white/10 px-4 py-5">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={approvingId === application.id}
                            onClick={() => approveApplication(application.id)}
                            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#4ce346]/55 px-4 text-xs font-black text-[#4ce346] transition hover:bg-[#4ce346]/10 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {approvingId === application.id ? (
                              <Loader2
                                className="animate-spin"
                                size={15}
                                aria-hidden="true"
                              />
                            ) : (
                              <CheckCircle2 size={15} aria-hidden="true" />
                            )}
                            {approvingId === application.id
                              ? "Approving..."
                              : "Approve & Email"}
                          </button>
                          <button
                            type="button"
                            className="inline-flex h-10 items-center gap-2 rounded-full border border-red-300/55 px-4 text-xs font-black text-red-200 transition hover:bg-red-400/10"
                          >
                            <XCircle size={15} aria-hidden="true" />
                            Reject
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-[#9cf0ff]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-6 shadow-[0_0_55px_rgba(0,218,243,0.08)] backdrop-blur-2xl sm:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#9cf0ff]">
              Live Support Desk
            </p>
            <h3 className="mt-2 text-2xl font-black text-white">
              Hybrid support chat operations
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c4c6cf]">
              Monitor open visitor tickets from the BISpace support widget and
              respond in real time from the administrator gateway.
            </p>
          </div>
          <span className="w-fit rounded-full border border-[#4ce346]/25 bg-[#002501]/35 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#4ce346]">
            {isSupportLoading
              ? "Loading tickets"
              : `${openTickets.length} open ticket${
                  openTickets.length === 1 ? "" : "s"
                }`}
          </span>
        </div>

        <div className="grid gap-5 xl:grid-cols-[0.78fr_1.22fr]">
          <div className="rounded-xl border border-white/10 bg-[#041628]/65 p-4">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-black text-white">Open Tickets</p>
                <p className="mt-1 text-xs font-semibold text-[#c4c6cf]">
                  Select a visitor request to join the conversation.
                </p>
              </div>
              <Headphones
                className="text-[#9cf0ff]"
                size={23}
                aria-hidden="true"
              />
            </div>

            <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
              {isSupportLoading ? (
                <div className="rounded-xl border border-white/10 bg-white/[0.045] p-6 text-center">
                  <Loader2
                    className="mx-auto animate-spin text-[#9cf0ff]"
                    size={26}
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-bold text-[#c4c6cf]">
                    Loading open support tickets...
                  </p>
                </div>
              ) : openTickets.length === 0 ? (
                <div className="rounded-xl border border-[#4ce346]/20 bg-[#002501]/20 p-6 text-center">
                  <CheckCircle2
                    className="mx-auto text-[#4ce346]"
                    size={30}
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-base font-black text-white">
                    No open support tickets
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                    New visitor conversations from the floating support widget
                    will appear here.
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {openTickets.map((ticket) => {
                    const isSelected = selectedTicket?.id === ticket.id;

                    return (
                      <motion.button
                        key={ticket.id}
                        layout
                        type="button"
                        onClick={() => {
                          setTicketMessages([]);
                          setSelectedTicket(ticket);
                        }}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: -6 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={`w-full rounded-xl border p-4 text-left transition hover:-translate-y-0.5 ${
                          isSelected
                            ? "border-[#9cf0ff]/45 bg-[#00daf3]/10 shadow-[0_0_26px_rgba(0,218,243,0.12)]"
                            : "border-white/10 bg-white/[0.045] hover:border-[#9cf0ff]/30 hover:bg-white/[0.07]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-black text-white">
                              {ticket.visitor_name ?? "Unknown visitor"}
                            </p>
                            <p className="mt-1 truncate text-xs font-bold text-[#9cf0ff]">
                              {ticket.topic ?? "General support"}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full border border-[#4ce346]/25 bg-[#002501]/35 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#4ce346]">
                            Open
                          </span>
                        </div>
                        <p className="mt-3 text-xs font-semibold text-[#c4c6cf]">
                          {formatDateTime(ticket.created_at)}
                        </p>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>
          </div>

          <div className="flex min-h-[520px] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#041628]/65">
            {selectedTicket ? (
              <>
                <div className="flex flex-col gap-4 border-b border-white/10 bg-white/[0.035] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                      Active Conversation
                    </p>
                    <h4 className="mt-1 truncate text-xl font-black text-white">
                      {selectedTicket.visitor_name ?? "Unknown visitor"}
                    </h4>
                    <p className="mt-1 truncate text-sm font-semibold text-[#9cf0ff]">
                      {selectedTicket.topic ?? "General support"} · Ticket #
                      {selectedTicket.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resolveSelectedTicket}
                    disabled={isResolvingTicket}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#4ce346]/55 px-4 text-xs font-black text-[#4ce346] transition hover:bg-[#4ce346]/10 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isResolvingTicket ? (
                      <Loader2
                        className="animate-spin"
                        size={15}
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2 size={15} aria-hidden="true" />
                    )}
                    Mark as Resolved
                  </button>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                  {isMessagesLoading ? (
                    <div className="flex h-full min-h-64 items-center justify-center">
                      <div className="text-center">
                        <Loader2
                          className="mx-auto animate-spin text-[#9cf0ff]"
                          size={28}
                          aria-hidden="true"
                        />
                        <p className="mt-3 text-sm font-bold text-[#c4c6cf]">
                          Loading message history...
                        </p>
                      </div>
                    </div>
                  ) : ticketMessages.length === 0 ? (
                    <div className="flex h-full min-h-64 items-center justify-center">
                      <div className="max-w-sm text-center">
                        <MessageSquareText
                          className="mx-auto text-[#9cf0ff]"
                          size={34}
                          aria-hidden="true"
                        />
                        <p className="mt-4 text-lg font-black text-white">
                          No messages yet
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                          Send the first admin reply to start the support
                          conversation.
                        </p>
                      </div>
                    </div>
                  ) : (
                    ticketMessages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={`flex ${
                          message.sender_role === "admin"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                            message.sender_role === "admin"
                              ? "bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] font-semibold text-[#001f24]"
                              : "border border-white/10 bg-white/[0.065] text-[#e0e3e5]"
                          }`}
                        >
                          <p>{message.content}</p>
                          <p
                            className={`mt-2 text-[10px] font-black uppercase tracking-wider ${
                              message.sender_role === "admin"
                                ? "text-[#00353b]/70"
                                : "text-[#c4c6cf]/60"
                            }`}
                          >
                            {message.sender_role === "admin"
                              ? "Admin"
                              : "Visitor"}{" "}
                            · {formatDateTime(message.created_at)}
                          </p>
                        </div>
                      </motion.div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <form
                  onSubmit={sendSupportMessage}
                  className="border-t border-white/10 bg-[#031322]/80 p-4"
                >
                  <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#0a243d]/90 p-2 focus-within:border-[#00daf3]/70 focus-within:ring-4 focus-within:ring-[#00daf3]/10">
                    <input
                      value={supportMessage}
                      onChange={(event) => setSupportMessage(event.target.value)}
                      placeholder="Reply to visitor..."
                      className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-[#c4c6cf]/55"
                    />
                    <button
                      type="submit"
                      disabled={
                        isSendingSupportMessage || !supportMessage.trim()
                      }
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] text-[#001f24] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label="Send admin support message"
                    >
                      {isSendingSupportMessage ? (
                        <Loader2
                          className="animate-spin"
                          size={17}
                          aria-hidden="true"
                        />
                      ) : (
                        <Send size={17} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-8 text-center">
                <div className="max-w-md">
                  <MessageSquareText
                    className="mx-auto text-[#9cf0ff]"
                    size={42}
                    aria-hidden="true"
                  />
                  <h4 className="mt-5 text-2xl font-black text-white">
                    Select a ticket to open live chat
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-[#c4c6cf]">
                    The conversation pane will fetch previous messages, attach
                    a realtime listener, and let you reply as an administrator.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[#4ce346]/20 border-l-white/20 border-t-white/20 bg-white/[0.055] p-7 shadow-[0_0_55px_rgba(76,227,70,0.08)] backdrop-blur-2xl sm:p-9">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]">
              Email & Communication Center
            </p>
            <h3 className="mt-6 text-3xl font-black leading-tight text-white">
              Brevo SMTP Integrations
            </h3>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#c4c6cf]">
              Trigger operational emails, approval notices, and onboarding
              broadcasts through the incubator communication pipeline.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#041628]/70 p-6">
            <label className="block">
              <span className="mb-3 block text-sm font-black uppercase tracking-[0.14em] text-[#9cf0ff]">
                Email Templates
              </span>
              <select className="h-12 w-full rounded-lg border border-white/10 bg-[#0a243d] px-4 text-sm font-bold text-white outline-none transition focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10">
                <option>Welcome to Incubator</option>
                <option>Missing Information</option>
                <option>KYC Approved</option>
                <option>Project Review Scheduled</option>
              </select>
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-[#c4c6cf]">
                <Mail className="text-[#4ce346]" size={22} aria-hidden="true" />
                <span className="text-sm font-semibold">
                  SMTP status: connected mock
                </span>
              </div>
              <button
                type="button"
                className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-6 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.22)] transition hover:scale-[1.02]"
              >
                Send Broadcast
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
