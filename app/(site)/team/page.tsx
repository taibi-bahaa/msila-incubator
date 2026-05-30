import Image from "next/image";
import { Beaker, BriefcaseBusiness, Code2, Factory, UsersRound } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const team = [
  {
    image: "/official/staff-director-upscaled.webp",
    title: "Incubator Direction",
    text: "Strategy, partnerships, program supervision, and institutional coordination.",
    source: "Official university incubator page",
  },
  {
    image: "/official/staff-member-1-upscaled.webp",
    title: "Mentorship & Programs",
    text: "Founder accompaniment, training follow-up, and Decree 1275 pathway support.",
    source: "Official university incubator page",
  },
  {
    image: "/official/staff-member-2-upscaled.webp",
    title: "Student Project Support",
    text: "Administrative support for student founders, applications, and incubator activities.",
    source: "Official university incubator page",
  },
  {
    image: "/official/staff-fablab-upscaled.webp",
    title: "FabLab Operations",
    text: "Prototype workflows, manufacturing tools, fabrication planning, and hardware mentoring.",
    source: "Official university incubator page",
  },
  {
    image: "/official/staff-amine-upscaled.webp",
    title: "Digital & IT Support",
    text: "Platform support, digital tools, and technical coordination for incubator services.",
    source: "Official university incubator page",
  },
] as const;

const roles = [
  {
    icon: BriefcaseBusiness,
    title: "Direction",
  },
  {
    icon: Factory,
    title: "FabLab",
  },
  {
    icon: Beaker,
    title: "BioLab",
  },
  {
    icon: Code2,
    title: "IT-Lab",
  },
] as const;

export default function TeamPage() {
  return (
    <PageShell
      eyebrow="Team"
      title="The people behind the founder journey."
      description="BISpace brings together incubator leadership, laboratory managers, professors, trainers, and support staff to accompany student founders through every stage."
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {team.map((member) => (
          <article
            key={member.image}
            className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.055] shadow-xl shadow-black/20 backdrop-blur-xl"
          >
            <div
              className="relative aspect-square bg-cover bg-center"
              style={{ backgroundImage: `url('${member.image}')` }}
            >
              <Image
                src={member.image}
                alt={`${member.title} profile`}
                fill
                unoptimized
                sizes="(min-width: 1280px) 20vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061b31]/80 to-transparent" />
            </div>
            <div className="p-5">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#4ce346]">
                {member.source}
              </p>
              <h2 className="mt-3 text-lg font-black text-white">
                {member.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#c4c6cf]">
                {member.text}
              </p>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-4 rounded-[1.75rem] border border-white/10 bg-[#061b31]/78 p-7">
        <UsersRound className="text-[#4ce346]" size={28} aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-black text-white">
          A multidisciplinary support structure
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-8 text-[#c4c6cf]">
          The official incubator structure highlights leadership, FabLab,
          BioLab, and IT-Lab responsibilities that work together to support
          students, researchers, and startup teams.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => {
            const Icon = role.icon;

            return (
              <div
                key={role.title}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4"
              >
                <Icon className="text-[#9cf0ff]" size={21} aria-hidden="true" />
                <span className="text-sm font-black text-white">
                  {role.title}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
