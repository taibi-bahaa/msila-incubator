import Link from "next/link";
import { ExternalLink, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "incubator@univ-msila.dz",
    href: "mailto:incubator@univ-msila.dz",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(066) 921-5759",
    href: "tel:+213669215759",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Mohamed Boudiaf University, M'sila 28000, Algeria",
    href: "https://www.univ-msila.dz",
  },
] as const;

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Reach the incubator team."
      description="Students, professors, partners, and startup ecosystem actors can contact BISpace for applications, lab access, training, partnership, and support questions."
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 shadow-xl shadow-black/20 backdrop-blur-xl">
          <h2 className="text-2xl font-black text-white">
            Direct channels
          </h2>
          <div className="mt-6 space-y-4">
            {contacts.map((contact) => {
              const Icon = contact.icon;

              return (
                <Link
                  key={contact.label}
                  href={contact.href}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-[#061b31]/70 p-4 transition hover:border-[#9cf0ff]/35"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#00daf3]/10 text-[#9cf0ff]">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-white">
                      {contact.label}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-[#c4c6cf]">
                      {contact.value}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-white/10 bg-[#061b31]/78 p-7">
          <MessageSquareText className="text-[#4ce346]" size={30} />
          <h2 className="mt-5 text-2xl font-black text-white">
            Need guided help?
          </h2>
          <p className="mt-3 text-base leading-8 text-[#c4c6cf]">
            Use the floating BISpace support assistant for Decree 1275 questions,
            facility access, application problems, and live admin tickets.
          </p>
          <Link
            href="https://web.facebook.com/p/%D8%AD%D8%A7%D8%B6%D9%86%D8%A9-%D8%A3%D8%B9%D9%85%D8%A7%D9%84-%D8%AC%D8%A7%D9%85%D8%B9%D8%A9-%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D9%84%D8%A9-100057652890846/"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full border border-[#9cf0ff]/35 px-5 text-sm font-black text-[#9cf0ff] transition hover:bg-[#00daf3]/10"
          >
            <ExternalLink size={18} aria-hidden="true" />
            Facebook Page
          </Link>
        </section>
      </div>
    </PageShell>
  );
}
