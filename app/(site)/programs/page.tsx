import { CheckCircle2, CircleDot, Lightbulb, Rocket } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const tracks = [
  {
    title: "Pre-incubation",
    text: "Awareness meetings, scientific seminars, ideation sessions, and early founder orientation.",
  },
  {
    title: "Incubation Training",
    text: "More than 85 hours across business models, pitching, marketing, AI, biology, legal setup, and finance.",
  },
  {
    title: "Decree 1275 Graduation",
    text: "A structured route for students turning graduation work into a startup or patent-backed project.",
  },
  {
    title: "Post-incubation",
    text: "Follow-up for startup labels, patent progress, partner introductions, and growth readiness.",
  },
] as const;

export default function ProgramsPage() {
  return (
    <PageShell
      eyebrow="Programs & Training"
      title="A staged route for serious student founders."
      description="The incubator programs help founders mature from idea discovery into validated startup projects with training, professor mentorship, prototype access, and pitch-panel readiness."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 shadow-xl shadow-black/20 backdrop-blur-xl">
          <span className="grid size-14 place-items-center rounded-2xl bg-[#4ce346]/10 text-[#4ce346]">
            <Rocket size={27} aria-hidden="true" />
          </span>
          <h2 className="mt-6 text-2xl font-black">Decree 1275 Pipeline</h2>
          <p className="mt-3 text-base leading-8 text-[#c4c6cf]">
            Students submit projects, pass administrator review, enter professor
            mentorship, and move toward pitch scheduling, startup labelling, or
            patent filing depending on the project path.
          </p>
          <div className="mt-7 space-y-4">
            {["Application", "Administrative review", "Mentorship", "Pitch panel"].map(
              (step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-[#00daf3]/10 text-[#9cf0ff]">
                    {index + 1}
                  </span>
                  <span className="text-sm font-black text-white">{step}</span>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="space-y-4">
          {tracks.map((track, index) => (
            <article
              key={track.title}
              className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-[#061b31]/78 p-5 shadow-lg shadow-black/20"
            >
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-[#00daf3]/10 text-[#9cf0ff]">
                {index === 0 ? (
                  <Lightbulb size={19} aria-hidden="true" />
                ) : index === tracks.length - 1 ? (
                  <CheckCircle2 size={19} aria-hidden="true" />
                ) : (
                  <CircleDot size={19} aria-hidden="true" />
                )}
              </span>
              <div>
                <h3 className="text-lg font-black text-white">
                  {track.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#c4c6cf]">
                  {track.text}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
