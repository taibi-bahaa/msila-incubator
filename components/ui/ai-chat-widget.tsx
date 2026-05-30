"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bot,
  Building2,
  GraduationCap,
  HandCoins,
  Headphones,
  Loader2,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

type SupportStep = "topics" | "faq" | "assistant" | "ticket" | "chat";

type SupportTopic = {
  id: string;
  label: string;
  icon: typeof GraduationCap;
  prompt: string;
  faqs: {
    question: string;
    answer: string;
  }[];
};

type TicketMessage = {
  id: string;
  ticket_id: string;
  sender_role: "visitor" | "admin";
  content: string;
  created_at?: string | null;
};

type AiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const supportTopics: SupportTopic[] = [
  {
    id: "decree-1275",
    label: "Decree 1275",
    icon: GraduationCap,
    prompt: "Ask about Decree 1275, thesis startup projects, or patents",
    faqs: [
      {
        question: "Can my final thesis become a startup project?",
        answer:
          "Yes. Under Ministerial Decree 1275, eligible students can replace the traditional thesis path with a startup or patent-backed graduation project.",
      },
      {
        question: "How strong is the program at M'sila?",
        answer:
          "The official incubator data lists 287 Decree 1275 projects and 548 enrolled students across faculties and institutes.",
      },
      {
        question: "Where do I submit my project?",
        answer:
          "Use the Apply Now page, create your account, upload your Student ID and verification selfie, then wait for administrator KYC approval.",
      },
    ],
  },
  {
    id: "facilities",
    label: "Incubator Facilities",
    icon: Building2,
    prompt: "Ask about BISpace, FabLab, BioLab, or QR lab access",
    faqs: [
      {
        question: "What is BISpace?",
        answer:
          "BISpace is the incubator's expanded two-story, 1,000sqm space for coworking, mentorship, prototyping, and pitch preparation.",
      },
      {
        question: "What facilities are available?",
        answer:
          "The incubator supports coworking, manufacturing prototyping, 3D printing workflows, and Biological Innovations Lab research coordination.",
      },
      {
        question: "Can I access the FabLab as a student founder?",
        answer:
          "Approved BISpace students can request FabLab access from their dashboard and generate a temporary QR entry pass.",
      },
    ],
  },
  {
    id: "funding-mentorship",
    label: "Funding & Mentorship",
    icon: HandCoins,
    prompt: "Ask about mentors, startup.dz labels, funding, or training",
    faqs: [
      {
        question: "Does the incubator help with patents?",
        answer:
          "Yes. The incubator coordinates with INAPI to protect student and researcher innovations through patent filing support.",
      },
      {
        question: "How do startup labels work?",
        answer:
          "BISpace guides eligible teams through startup.dz registration and innovative project labelling so they can prepare for national startup support pathways.",
      },
      {
        question: "Can my team join training programs?",
        answer:
          "Yes. The incubation program includes more than 85 hours across business modeling, pitching, digital marketing, funding readiness, legal setup, AI, and biology tracks.",
      },
    ],
  },
  {
    id: "technical-issue",
    label: "Technical Issue",
    icon: Headphones,
    prompt: "Ask about login, upload, dashboard, or account problems",
    faqs: [
      {
        question: "I cannot sign in to BISpace. What should I check?",
        answer:
          "Confirm that your university email is approved by the administrator and that your role has been assigned in the BISpace profiles table.",
      },
      {
        question: "My file upload failed. What file types are accepted?",
        answer:
          "The application form accepts PDF, JPG, JPEG, and PNG files for Student ID and selfie verification uploads.",
      },
      {
        question: "Why did my dashboard not appear after login?",
        answer:
          "Dashboard routing depends on your approved role: student, professor, or admin. If your profile is still pending, contact support.",
      },
    ],
  },
];

const SUPPORT_TIME_ZONE = "Africa/Algiers";

function getSupportWindowStatus() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SUPPORT_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? 0,
  );
  const isOpen = hour >= 8 && hour < 16;
  const currentTime = `${String(hour).padStart(2, "0")}:${String(
    minute,
  ).padStart(2, "0")}`;

  return {
    isOpen,
    currentTime,
    label: isOpen
      ? `Live support is open now (${currentTime}, Algeria time)`
      : `Live support is closed (${currentTime}, Algeria time)`,
    detail: isOpen
      ? "Admins are available from 08:00 to 16:00. You can open a live ticket now."
      : "Admins answer live tickets from 08:00 to 16:00. The AI assistant and FAQs remain available anytime.",
  };
}

function getPayloadRecord(payload: unknown) {
  return (payload as { new?: Record<string, unknown> }).new;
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

export function AiChatWidget() {
  const pathname = usePathname();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<SupportStep>("topics");
  const [selectedTopic, setSelectedTopic] = useState<SupportTopic | null>(null);
  const [visitorName, setVisitorName] = useState("");
  const [activeTicketId, setActiveTicketId] = useState<string | null>(null);
  const [messages, setMessages] = useState<TicketMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([
    {
      id: "assistant-welcome",
      role: "assistant",
      content:
        "Hello! I am the BISpace AI Assistant. Ask me about Decree 1275, patents, facilities, applications, training, or incubator statistics.",
    },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [supportWindow, setSupportWindow] = useState(getSupportWindowStatus);

  const supabase = useMemo(() => createClient(), []);
  const isDashboardRoute = useMemo(
    () => pathname?.startsWith("/dashboard"),
    [pathname],
  );

  useEffect(() => {
    if (!activeTicketId) {
      return;
    }

    const channel = supabase
      .channel(`support-ticket-${activeTicketId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "ticket_messages",
          filter: `ticket_id=eq.${activeTicketId}`,
        },
        (payload) => {
          const record = getPayloadRecord(payload);

          if (!record) {
            return;
          }

          const incomingMessage = normalizeTicketMessage(record);

          setMessages((currentMessages) => {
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
          toast.error("Realtime connection interrupted", {
            description:
              "Messages may be delayed. You can still send a support ticket.",
          });
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeTicketId, supabase]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSupportWindow(getSupportWindowStatus());
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  if (isDashboardRoute) {
    return null;
  }

  function selectTopic(topic: SupportTopic) {
    setSelectedTopic(topic);
    setStep("faq");
  }

  function askSuggestedQuestion(question: string) {
    setAiInput(question);
    setStep("assistant");
  }

  function requestLiveTicket() {
    if (!supportWindow.isOpen) {
      toast.error("Live support is closed", {
        description:
          "Admins answer live tickets from 08:00 to 16:00 Algeria time. You can still use the AI assistant and FAQ topics.",
      });
      return;
    }

    setStep("ticket");
  }

  function resetSupportFlow() {
    setStep("topics");
    setSelectedTopic(null);
    setVisitorName("");
    setActiveTicketId(null);
    setMessages([]);
    setMessageInput("");
    setAiInput("");
  }

  async function sendAiMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = aiInput.trim();

    if (!trimmedMessage || isAiLoading) {
      return;
    }

    const userMessage: AiMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedMessage,
    };

    setStep("assistant");
    setAiMessages((currentMessages) => [...currentMessages, userMessage]);
    setAiInput("");
    setIsAiLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmedMessage }),
      });

      const payload = (await response.json().catch(() => null)) as {
        message?: string;
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(payload?.error ?? "The assistant could not answer.");
      }

      setAiMessages((currentMessages) => [
        ...currentMessages,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            payload?.message ??
            "I can help with Decree 1275, BISpace facilities, patents, and applications.",
        },
      ]);
    } catch (error) {
      toast.error("AI assistant unavailable", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again or open a support ticket.",
      });
      setAiMessages((currentMessages) => [
        ...currentMessages,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "I could not reach the assistant endpoint right now. You can still use the topic FAQs or open a live admin ticket.",
        },
      ]);
    } finally {
      setIsAiLoading(false);
    }
  }

  async function createSupportTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = visitorName.trim();

    if (!selectedTopic) {
      toast.error("Choose a support topic first.");
      setStep("topics");
      return;
    }

    if (!supportWindow.isOpen) {
      toast.error("Live support is closed", {
        description:
          "Please return between 08:00 and 16:00 Algeria time to open a live admin ticket.",
      });
      return;
    }

    if (!trimmedName) {
      toast.error("Name required", {
        description: "Please enter your name before opening a live ticket.",
      });
      return;
    }

    setIsCreatingTicket(true);

    try {
      const insertResult = await supabase
        .from("support_tickets")
        .insert({
          visitor_name: trimmedName,
          topic: selectedTopic.label,
        })
        .select("id")
        .single();

      if (insertResult.error) {
        throw new Error(insertResult.error.message);
      }

      const ticketId = String(insertResult.data?.id);

      if (!ticketId || ticketId === "undefined") {
        throw new Error("Supabase did not return a support ticket id.");
      }

      setActiveTicketId(ticketId);
      setMessages([
        {
          id: `system-${ticketId}`,
          ticket_id: ticketId,
          sender_role: "admin",
          content:
            "Your support ticket is open. Send your first message and an administrator can reply here.",
        },
      ]);
      setStep("chat");
      toast.success("Support ticket created", {
        description: "A BISpace administrator can now join this conversation.",
      });
    } catch (error) {
      toast.error("Ticket creation failed", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again or email incubator@univ-msila.dz.",
      });
    } finally {
      setIsCreatingTicket(false);
    }
  }

  async function sendTicketMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = messageInput.trim();

    if (!activeTicketId || !trimmedMessage || isSendingMessage) {
      return;
    }

    setIsSendingMessage(true);

    try {
      const { data, error } = await supabase
        .from("ticket_messages")
        .insert({
          ticket_id: activeTicketId,
          sender_role: "visitor",
          content: trimmedMessage,
        })
        .select("id, ticket_id, sender_role, content, created_at")
        .single();

      if (error) {
        throw new Error(error.message);
      }

      if (data) {
        const sentMessage = normalizeTicketMessage(data);

        setMessages((currentMessages) => {
          if (
            currentMessages.some((message) => message.id === sentMessage.id)
          ) {
            return currentMessages;
          }

          return [...currentMessages, sentMessage];
        });
      }

      setMessageInput("");
    } catch (error) {
      toast.error("Message not sent", {
        description:
          error instanceof Error
            ? error.message
            : "Please check your connection and try again.",
      });
    } finally {
      setIsSendingMessage(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[90] sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mb-4 flex h-[min(640px,calc(100vh-7rem))] w-[calc(100vw-2.5rem)] max-w-[410px] flex-col overflow-hidden rounded-2xl border border-white/10 border-l-white/20 border-t-white/20 bg-[#061b31]/95 shadow-2xl shadow-black/35 backdrop-blur-2xl"
          >
            <header className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
              <div className="flex items-center gap-3">
                {step !== "topics" ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (step === "assistant") {
                        setStep("topics");
                        return;
                      }

                      if (step === "chat") {
                        setStep("ticket");
                        return;
                      }

                      if (step === "ticket") {
                        setStep("faq");
                        return;
                      }

                      setStep("topics");
                    }}
                    className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.055] text-[#c4c6cf] transition hover:border-[#9cf0ff]/40 hover:text-white"
                    aria-label="Go back"
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                ) : (
                  <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#00daf3] to-[#4ce346] text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.26)]">
                    <Bot size={21} aria-hidden="true" />
                  </span>
                )}
                <div>
                  <h2 className="text-sm font-black text-white">
                    BISpace Support
                  </h2>
                  <p className="text-xs font-semibold text-[#9cf0ff]">
                    {selectedTopic?.label ?? "Guided incubator help"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.055] text-[#c4c6cf] transition hover:border-[#9cf0ff]/40 hover:text-white"
                aria-label="Close BISpace Support"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                {step === "topics" ? (
                  <motion.div
                    key="topics"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 18 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="h-full overflow-y-auto px-5 py-5"
                  >
                    <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-5">
                      <span className="grid size-12 place-items-center rounded-2xl bg-[#00daf3]/10 text-[#9cf0ff]">
                        <Sparkles size={24} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-black leading-7 text-white">
                        Welcome to BISpace Support. What do you need help with?
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                        Start with a topic, ask the AI directly, or open a live
                        admin ticket during center hours.
                      </p>
                    </div>

                    <div
                      className={`mt-4 rounded-2xl border p-4 ${
                        supportWindow.isOpen
                          ? "border-[#4ce346]/25 bg-[#002501]/24"
                          : "border-amber-300/25 bg-amber-300/10"
                      }`}
                    >
                      <p
                        className={`text-xs font-black uppercase tracking-[0.14em] ${
                          supportWindow.isOpen
                            ? "text-[#4ce346]"
                            : "text-amber-200"
                        }`}
                      >
                        {supportWindow.label}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-[#c4c6cf]">
                        {supportWindow.detail}
                      </p>
                    </div>

                    <div className="mt-5 space-y-3">
                      {supportTopics.map((topic) => {
                        const Icon = topic.icon;

                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => selectTopic(topic)}
                            className="flex min-h-14 w-full items-center gap-3 rounded-full border border-white/10 bg-[#0a243d]/75 px-4 text-left text-sm font-black text-white transition hover:-translate-y-0.5 hover:border-[#9cf0ff]/45 hover:bg-[#00daf3]/10"
                          >
                            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00daf3]/10 text-[#9cf0ff]">
                              <Icon size={19} aria-hidden="true" />
                            </span>
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>

                    <form
                      onSubmit={sendAiMessage}
                      className="mt-5 rounded-2xl border border-[#9cf0ff]/20 bg-[#041628]/75 p-4"
                    >
                      <label className="block">
                        <span className="mb-2 block text-sm font-black text-white">
                          Ask BISpace AI
                        </span>
                        <span className="mb-3 block text-xs leading-5 text-[#c4c6cf]">
                          Get an instant answer first. You can still talk to an
                          admin from any FAQ topic.
                        </span>
                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0a243d]/90 p-2 focus-within:border-[#00daf3]/70 focus-within:ring-4 focus-within:ring-[#00daf3]/10">
                          <input
                            value={aiInput}
                            onChange={(event) => setAiInput(event.target.value)}
                            placeholder="Ask about Decree 1275..."
                            className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-[#c4c6cf]/55"
                          />
                          <button
                            type="submit"
                            disabled={isAiLoading || !aiInput.trim()}
                            className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] text-[#001f24] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                            aria-label="Ask BISpace AI"
                          >
                            {isAiLoading ? (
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
                      </label>
                    </form>
                  </motion.div>
                ) : null}

                {step === "assistant" ? (
                  <motion.div
                    key="assistant"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="flex h-full flex-col"
                  >
                    <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                      {aiMessages.map((message) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className={`flex ${
                            message.role === "user"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[84%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                              message.role === "user"
                                ? "bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] font-semibold text-[#001f24]"
                                : "border border-white/10 bg-white/[0.06] text-[#e0e3e5]"
                            }`}
                          >
                            {message.content}
                          </div>
                        </motion.div>
                      ))}
                      {isAiLoading ? (
                        <div className="flex justify-start">
                          <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-[#c4c6cf]">
                            <Loader2
                              className="animate-spin text-[#9cf0ff]"
                              size={16}
                              aria-hidden="true"
                            />
                            Thinking...
                          </div>
                        </div>
                      ) : null}

                      <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                          Suggested topics
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {supportTopics.map((topic) => (
                            <button
                              key={topic.id}
                              type="button"
                              onClick={() => selectTopic(topic)}
                              className="rounded-full border border-[#9cf0ff]/25 px-3 py-2 text-xs font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/10"
                            >
                              {topic.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <form
                      onSubmit={sendAiMessage}
                      className="border-t border-white/10 bg-[#041628]/80 p-4"
                    >
                      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#0a243d]/90 p-2 focus-within:border-[#00daf3]/70 focus-within:ring-4 focus-within:ring-[#00daf3]/10">
                        <input
                          value={aiInput}
                          onChange={(event) => setAiInput(event.target.value)}
                          placeholder="Ask another question..."
                          className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-[#c4c6cf]/55"
                        />
                        <button
                          type="submit"
                          disabled={isAiLoading || !aiInput.trim()}
                          className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] text-[#001f24] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label="Send AI message"
                        >
                          {isAiLoading ? (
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
                  </motion.div>
                ) : null}

                {step === "faq" && selectedTopic ? (
                  <motion.div
                    key="faq"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="flex h-full flex-col"
                  >
                    <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                          FAQ Guidance
                        </p>
                        <h3 className="mt-2 text-2xl font-black text-white">
                          {selectedTopic.label}
                        </h3>
                      </div>

                      {selectedTopic.faqs.map((faq) => (
                        <article
                          key={faq.question}
                          className="rounded-2xl border border-white/10 bg-white/[0.055] p-4"
                        >
                          <h4 className="text-sm font-black leading-6 text-[#d4e3ff]">
                            {faq.question}
                          </h4>
                          <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                            {faq.answer}
                          </p>
                          <button
                            type="button"
                            onClick={() => askSuggestedQuestion(faq.question)}
                            className="mt-3 text-xs font-black text-[#9cf0ff] transition hover:text-[#4ce346]"
                          >
                            Ask AI about this
                          </button>
                        </article>
                      ))}
                    </div>

                    <div className="border-t border-white/10 bg-[#041628]/80 p-4">
                      <p
                        className={`mb-3 text-xs font-bold ${
                          supportWindow.isOpen
                            ? "text-[#4ce346]"
                            : "text-amber-200"
                        }`}
                      >
                        {supportWindow.label}. Admin live chat hours: 08:00 -
                        16:00.
                      </p>
                      <button
                        type="button"
                        onClick={requestLiveTicket}
                        disabled={!supportWindow.isOpen}
                        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-5 text-sm font-black text-[#001f24] shadow-[0_0_24px_rgba(0,218,243,0.2)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:grayscale disabled:opacity-55"
                      >
                        {supportWindow.isOpen
                          ? "I still need help (Talk to Admin)"
                          : "Live Support Opens at 08:00"}
                      </button>
                    </div>
                  </motion.div>
                ) : null}

                {step === "ticket" && selectedTopic ? (
                  <motion.div
                    key="ticket"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="h-full overflow-y-auto px-5 py-5"
                  >
                    <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-5">
                      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#9cf0ff]">
                        Live Ticket Initialization
                      </p>
                      <h3 className="mt-3 text-2xl font-black text-white">
                        Talk to an administrator
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#c4c6cf]">
                        We will create a support ticket for{" "}
                        <span className="font-black text-[#4ce346]">
                          {selectedTopic.label}
                        </span>
                        . Enter your name so the BISpace team can identify the
                        request.
                      </p>
                      <div
                        className={`mt-4 rounded-xl border p-3 ${
                          supportWindow.isOpen
                            ? "border-[#4ce346]/25 bg-[#002501]/24"
                            : "border-amber-300/25 bg-amber-300/10"
                        }`}
                      >
                        <p className="text-xs font-bold text-[#c4c6cf]">
                          {supportWindow.detail}
                        </p>
                      </div>
                    </div>

                    <form onSubmit={createSupportTicket} className="mt-5">
                      <label className="block">
                        <span className="mb-2 block text-sm font-bold text-[#c4c6cf]">
                          Your Name
                        </span>
                        <input
                          value={visitorName}
                          onChange={(event) =>
                            setVisitorName(event.target.value)
                          }
                          placeholder="Amina Belkacem"
                          autoComplete="name"
                          className="h-13 w-full rounded-xl border border-white/10 bg-[#0a243d]/90 px-4 text-sm font-bold text-white outline-none transition placeholder:text-[#c4c6cf]/45 focus:border-[#00daf3] focus:ring-4 focus:ring-[#00daf3]/10"
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={isCreatingTicket || !supportWindow.isOpen}
                        className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] px-5 text-sm font-black text-[#001f24] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isCreatingTicket ? (
                          <Loader2
                            className="animate-spin"
                            size={17}
                            aria-hidden="true"
                          />
                        ) : (
                          <Headphones size={17} aria-hidden="true" />
                        )}
                        {isCreatingTicket
                          ? "Creating Ticket"
                          : supportWindow.isOpen
                            ? "Start Live Support"
                            : "Live Support Closed"}
                      </button>
                    </form>
                  </motion.div>
                ) : null}

                {step === "chat" && activeTicketId ? (
                  <motion.div
                    key="chat"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="flex h-full flex-col"
                  >
                    <div className="border-b border-white/10 px-5 py-3">
                      <p className="truncate text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                        Ticket #{activeTicketId}
                      </p>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className={`flex ${
                            message.sender_role === "visitor"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                              message.sender_role === "visitor"
                                ? "bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] font-semibold text-[#001f24]"
                                : "border border-white/10 bg-white/[0.06] text-[#e0e3e5]"
                            }`}
                          >
                            {message.content}
                          </div>
                        </motion.div>
                      ))}
                      <div ref={chatEndRef} />
                    </div>

                    <form
                      onSubmit={sendTicketMessage}
                      className="border-t border-white/10 bg-[#041628]/80 p-4"
                    >
                      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#0a243d]/90 p-2 focus-within:border-[#00daf3]/70 focus-within:ring-4 focus-within:ring-[#00daf3]/10">
                        <input
                          value={messageInput}
                          onChange={(event) =>
                            setMessageInput(event.target.value)
                          }
                          placeholder="Write to admin..."
                          className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-[#c4c6cf]/55"
                        />
                        <button
                          type="submit"
                          disabled={isSendingMessage || !messageInput.trim()}
                          className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-[#00daf3] to-[#4ce346] text-[#001f24] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label="Send support message"
                        >
                          {isSendingMessage ? (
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
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
            return;
          }

          setIsOpen(true);

          if (!activeTicketId) {
            resetSupportFlow();
          }
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="ml-auto grid size-16 place-items-center rounded-full bg-gradient-to-br from-[#00daf3] via-[#9cf0ff] to-[#4ce346] text-[#001f24] shadow-[0_0_34px_rgba(0,218,243,0.5)] ring-1 ring-white/20"
        aria-label="Open BISpace Support"
        aria-expanded={isOpen}
      >
        <Bot size={28} strokeWidth={2.2} aria-hidden="true" />
      </motion.button>
    </div>
  );
}
