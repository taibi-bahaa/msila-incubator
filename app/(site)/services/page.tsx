import {
  BadgeCheck,
  BrainCircuit,
  FileBadge2,
  FlaskConical,
  Handshake,
  Presentation,
} from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const services = [
  {
    icon: BrainCircuit,
    title: "Idea Validation",
    text: "Clarify the problem, target users, value proposition, and first experiment before investing in a full build.",
  },
  {
    icon: Presentation,
    title: "Pitch Preparation",
    text: "Turn technical projects into investor-ready stories with decks, demo scripts, and jury rehearsal.",
  },
  {
    icon: FlaskConical,
    title: "Lab Access",
    text: "Coordinate prototyping in FabLab and BioLab environments for hardware, biology, and research-driven ventures.",
  },
  {
    icon: FileBadge2,
    title: "Patent Support",
    text: "Prepare patent-ready projects for INAPI coordination and intellectual property documentation.",
  },
  {
    icon: BadgeCheck,
    title: "Startup.dz Guidance",
    text: "Support teams preparing for innovative project and startup labelling on the national platform.",
  },
  {
    icon: Handshake,
    title: "Partner Access",
    text: "Connect founders with professors, coaches, institutions, and socio-economic partners.",
  },
] as const;

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Services"
      title="Founder support from thesis idea to launch."
      description="BISpace services are designed around the real bottlenecks of student entrepreneurship: validation, mentoring, prototyping, intellectual property, labelling, and market readiness."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#9cf0ff]/35"
            >
              <span className="grid size-13 place-items-center rounded-2xl bg-[#00daf3]/10 text-[#9cf0ff]">
                <Icon size={25} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-black text-white">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#c4c6cf]">
                {service.text}
              </p>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
