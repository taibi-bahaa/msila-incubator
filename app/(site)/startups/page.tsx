import { ArrowUpRight, BadgeCheck, Leaf, Microscope, Wrench } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const startups = [
  {
    sector: "Biotechnology",
    title: "BioLab Diagnostics Concept",
    text: "A student research project exploring laboratory-assisted health and biology innovation.",
    icon: Microscope,
  },
  {
    sector: "Green Industry",
    title: "Circular Materials Venture",
    text: "A sustainability-focused startup concept moving from academic research to field validation.",
    icon: Leaf,
  },
  {
    sector: "Manufacturing",
    title: "FabLab Hardware Prototype",
    text: "A hardware team using rapid prototyping workflows to validate an industrial product idea.",
    icon: Wrench,
  },
] as const;

export default function StartupsPage() {
  return (
    <PageShell
      eyebrow="Startup Showcase"
      title="Projects moving from campus to market."
      description="This showcase is prepared for incubated teams, patent-backed projects, labelled innovative projects, and founder stories from the University of M'sila ecosystem."
    >
      <section className="grid gap-4 md:grid-cols-3">
        {startups.map((startup) => {
          const Icon = startup.icon;

          return (
            <article
              key={startup.title}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-xl shadow-black/20 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-13 place-items-center rounded-2xl bg-[#4ce346]/10 text-[#4ce346]">
                  <Icon size={25} aria-hidden="true" />
                </span>
                <ArrowUpRight className="text-[#9cf0ff]" size={22} />
              </div>
              <p className="mt-6 text-xs font-black uppercase tracking-[0.16em] text-[#9cf0ff]">
                {startup.sector}
              </p>
              <h2 className="mt-3 text-xl font-black text-white">
                {startup.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#c4c6cf]">
                {startup.text}
              </p>
            </article>
          );
        })}
      </section>

      <section className="mt-4 rounded-[1.75rem] border border-white/10 bg-[#061b31]/78 p-7">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#4ce346]">
              Ecosystem impact
            </p>
            <h2 className="mt-3 text-3xl font-black text-white">
              17 graduated startups and 52 labelled innovative projects.
            </h2>
          </div>
          <BadgeCheck className="size-16 shrink-0 text-[#00daf3]" />
        </div>
      </section>
    </PageShell>
  );
}
