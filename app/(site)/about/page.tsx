import { Building2, CalendarDays, Landmark, Trophy } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const milestones = [
  {
    year: "2018",
    title: "Autumn University",
    text: "The incubator idea began as a university entrepreneurship initiative for students and researchers.",
  },
  {
    year: "2019",
    title: "Ministerial Decree 182",
    text: "The University of M'sila Business Incubator was formally established on May 27, 2019.",
  },
  {
    year: "2020",
    title: "Ministerial Decree 113",
    text: "The incubator was reinforced as a common research service supporting innovation and startup creation.",
  },
  {
    year: "2021",
    title: "National Label",
    text: "M'sila became the first university incubator in the sector to obtain the official incubator label.",
  },
] as const;

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About BISpace"
      title="A university incubator built for Algeria's next founders."
      description="The M'sila University Business Incubator connects students, researchers, professors, laboratories, and economic partners into one Fourth Generation University ecosystem."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 shadow-xl shadow-black/20 backdrop-blur-xl">
          <span className="grid size-14 place-items-center rounded-2xl bg-[#00daf3]/10 text-[#9cf0ff]">
            <Building2 size={27} aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-2xl font-black">Mission</h2>
          <p className="mt-3 text-base leading-8 text-[#c4c6cf]">
            BISpace helps transform academic research and graduation projects
            into protected intellectual property, viable startups, and
            pitch-ready ventures through mentorship, training, lab access, and
            institutional coordination.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["287", "1275 projects"],
              ["548", "students"],
              ["202", "patent files"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-[#061b31]/70 p-4"
              >
                <div className="text-3xl font-black text-[#00daf3]">
                  {value}
                </div>
                <p className="mt-1 text-sm font-bold text-[#c4c6cf]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          {milestones.map((milestone) => (
            <article
              key={milestone.year}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-lg shadow-black/20 backdrop-blur-xl"
            >
              <CalendarDays className="text-[#4ce346]" size={24} />
              <div className="mt-4 text-3xl font-black text-white">
                {milestone.year}
              </div>
              <h3 className="mt-3 text-lg font-black text-[#9cf0ff]">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                {milestone.text}
              </p>
            </article>
          ))}
        </section>
      </div>

      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <article className="rounded-[1.5rem] border border-white/10 bg-[#061b31]/75 p-6">
          <Landmark className="text-[#9cf0ff]" size={25} aria-hidden="true" />
          <h3 className="mt-4 text-xl font-black">Governance</h3>
          <p className="mt-2 text-sm leading-7 text-[#c4c6cf]">
            The incubator operates with university administration, selection
            committees, researchers, and socio-economic partners to evaluate,
            accompany, and mature student projects.
          </p>
        </article>
        <article className="rounded-[1.5rem] border border-white/10 bg-[#061b31]/75 p-6">
          <Trophy className="text-[#4ce346]" size={25} aria-hidden="true" />
          <h3 className="mt-4 text-xl font-black">National Recognition</h3>
          <p className="mt-2 text-sm leading-7 text-[#c4c6cf]">
            The incubator has been recognized nationally for startup creation
            and patent deposits, making it a reference model for university
            entrepreneurship.
          </p>
        </article>
      </section>
    </PageShell>
  );
}
