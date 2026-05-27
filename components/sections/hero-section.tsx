import Link from "next/link";
import { ArrowRight, GraduationCap, Rocket, Users } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { MotionReveal } from "@/components/ui/motion-reveal";

const stats = [
  { label: "Programs", value: "Training" },
  { label: "Support", value: "Mentors" },
  { label: "Showcase", value: "Startups" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#eef8f4] pt-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.24),transparent_34%),linear-gradient(135deg,#f7fbf8_0%,#d9f1e9_48%,#fff7e6_100%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <MotionReveal className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-teal-900/10 bg-white/70 px-4 py-2 text-sm font-medium text-[var(--brand-700)] shadow-sm backdrop-blur">
            University entrepreneurship and innovation hub
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-[var(--brand-900)] sm:text-5xl lg:text-6xl">
            University of M&apos;sila Business Incubator
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
            A fast, mobile-first platform for startup programs, founder
            training, incubator services, team visibility, and venture
            showcases powered by a future Headless WordPress backend.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/programs"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[var(--brand-700)] px-5 font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:bg-[var(--brand-900)]"
            >
              Explore programs
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-teal-900/15 bg-white/75 px-5 font-semibold text-[var(--brand-900)] backdrop-blur transition hover:bg-white"
            >
              Contact the incubator
            </Link>
          </div>
        </MotionReveal>

        <MotionReveal>
          <GlassPanel className="p-5 sm:p-6">
            <div className="grid gap-4">
              <div className="rounded-lg bg-[var(--brand-900)] p-6 text-white">
                <Rocket className="mb-8" size={34} aria-hidden="true" />
                <h2 className="text-2xl font-semibold">From idea to launch</h2>
                <p className="mt-3 text-sm leading-6 text-white/78">
                  Structured tracks for students, researchers, and founders to
                  validate ideas, build prototypes, and connect with mentors.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-white/72 p-5">
                  <GraduationCap
                    className="text-[var(--brand-700)]"
                    size={28}
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-semibold text-[var(--brand-900)]">
                    Training-first
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Programs, workshops, and practical startup education.
                  </p>
                </div>
                <div className="rounded-lg bg-white/72 p-5">
                  <Users
                    className="text-[var(--accent-500)]"
                    size={28}
                    aria-hidden="true"
                  />
                  <p className="mt-4 font-semibold text-[var(--brand-900)]">
                    Community-led
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Team, mentors, partners, and founders in one platform.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-lg bg-white/70 p-4">
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="mt-1 font-semibold text-[var(--brand-900)]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>
        </MotionReveal>
      </div>
    </section>
  );
}
