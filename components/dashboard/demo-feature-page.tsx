import type { LucideIcon } from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Metric = {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
};

type FeatureCard = {
  title: string;
  description: string;
  meta: string;
  icon: LucideIcon;
};

type FeatureTable = {
  title: string;
  description: string;
  headers: string[];
  rows: string[][];
};

type DemoFeaturePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  metrics: Metric[];
  cards: FeatureCard[];
  table?: FeatureTable;
  checklist: string[];
  consoleMode?: boolean;
};

export function DemoFeaturePage({
  eyebrow,
  title,
  description,
  metrics,
  cards,
  table,
  checklist,
  consoleMode = false,
}: DemoFeaturePageProps) {
  const surface = consoleMode
    ? "border-[#9cf0ff]/15 bg-[#020b12]/90 shadow-black/25"
    : "border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] shadow-black/15";
  const muted = consoleMode ? "text-[#9fb7bd]" : "text-[#c4c6cf]";
  const text = consoleMode ? "text-[#d7f9ff]" : "text-white";
  const accent = consoleMode ? "text-[#4ce346]" : "text-[#9cf0ff]";
  const accentSoft = consoleMode
    ? "border-[#4ce346]/25 bg-[#002501]/35 text-[#4ce346]"
    : "border-[#9cf0ff]/25 bg-[#00daf3]/10 text-[#9cf0ff]";

  return (
    <main className="mx-auto max-w-7xl space-y-7">
      <section
        className={`overflow-hidden rounded-xl border p-7 shadow-2xl backdrop-blur-2xl sm:p-9 ${surface}`}
      >
        <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-4xl">
            <p
              className={`inline-flex rounded-full border px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] ${accentSoft}`}
            >
              {eyebrow}
            </p>
            <h2 className={`mt-6 text-3xl font-black leading-tight sm:text-5xl ${text}`}>
              {title}
            </h2>
            <p className={`mt-5 max-w-3xl text-base leading-8 ${muted}`}>
              {description}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-4 text-sm font-bold leading-6 ${accentSoft}`}
          >
            UI preview only. Backend actions will be connected in the next phase.
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className={`rounded-xl border p-5 shadow-xl backdrop-blur-2xl ${surface}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-xs font-black uppercase tracking-[0.16em] ${muted}`}>
                    {metric.label}
                  </p>
                  <p className={`mt-3 text-3xl font-black ${accent}`}>
                    {metric.value}
                  </p>
                </div>
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-2xl border ${accentSoft}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
              </div>
              <p className={`mt-4 text-sm leading-6 ${muted}`}>{metric.detail}</p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              key={card.title}
              className={`group rounded-xl border p-6 shadow-xl backdrop-blur-2xl transition hover:-translate-y-1 ${surface}`}
            >
              <span
                className={`grid size-13 place-items-center rounded-2xl border ${accentSoft}`}
              >
                <Icon size={24} aria-hidden="true" />
              </span>
              <p className={`mt-6 text-xs font-black uppercase tracking-[0.16em] ${accent}`}>
                {card.meta}
              </p>
              <h3 className={`mt-3 text-xl font-black ${text}`}>{card.title}</h3>
              <p className={`mt-3 text-sm leading-7 ${muted}`}>{card.description}</p>
              <button
                type="button"
                className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-black transition group-hover:translate-x-0.5 ${accentSoft}`}
              >
                Preview Flow
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        {table ? (
          <div className={`overflow-hidden rounded-xl border shadow-xl backdrop-blur-2xl ${surface}`}>
            <div className="border-b border-white/10 p-6">
              <h3 className={`text-2xl font-black ${text}`}>{table.title}</h3>
              <p className={`mt-2 text-sm leading-6 ${muted}`}>{table.description}</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className={consoleMode ? "bg-[#002501]/35" : "bg-[#00daf3]/10"}>
                  <tr>
                    {table.headers.map((header) => (
                      <th
                        key={header}
                        className={`px-5 py-4 text-xs font-black uppercase tracking-[0.14em] ${accent}`}
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className={`divide-y ${consoleMode ? "divide-[#9cf0ff]/10" : "divide-white/10"}`}>
                  {table.rows.map((row) => (
                    <tr key={row.join("-")} className="transition hover:bg-white/[0.035]">
                      {row.map((cell) => (
                        <td key={cell} className={`px-5 py-4 font-semibold leading-6 ${muted}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        <aside className={`rounded-xl border p-6 shadow-xl backdrop-blur-2xl ${surface}`}>
          <p className={`text-xs font-black uppercase tracking-[0.18em] ${accent}`}>
            Next Backend Hooks
          </p>
          <div className="mt-5 space-y-4">
            {checklist.map((item) => (
              <div key={item} className="flex gap-3">
                <CheckCircle2
                  className={`mt-0.5 shrink-0 ${consoleMode ? "text-[#4ce346]" : "text-[#9cf0ff]"}`}
                  size={18}
                  aria-hidden="true"
                />
                <p className={`text-sm font-semibold leading-6 ${muted}`}>{item}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
