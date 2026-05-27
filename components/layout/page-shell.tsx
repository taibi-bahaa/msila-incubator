import { SiteHeader } from "@/components/layout/site-header";
import { GlassPanel } from "@/components/ui/glass-panel";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageShell({ eyebrow, title, description }: PageShellProps) {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-[#f7fbf8] px-4 pt-28 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-4xl py-16">
          <GlassPanel className="p-6 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--brand-700)]">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-3xl font-semibold text-[var(--brand-900)] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700">
              {description}
            </p>
          </GlassPanel>
        </section>
      </main>
    </>
  );
}
