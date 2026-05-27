import Link from "next/link";
import { WifiOff } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";

export default function OfflinePage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#eef8f4] px-4">
      <GlassPanel className="max-w-md p-8 text-center">
        <WifiOff
          className="mx-auto text-[var(--brand-700)]"
          size={42}
          aria-hidden="true"
        />
        <h1 className="mt-6 text-3xl font-semibold text-[var(--brand-900)]">
          You are offline
        </h1>
        <p className="mt-4 text-sm leading-6 text-slate-700">
          The incubator platform is ready for offline fallback. Reconnect to
          refresh programs, services, team profiles, and startup data.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[var(--brand-700)] px-5 font-semibold text-white"
        >
          Back home
        </Link>
      </GlassPanel>
    </main>
  );
}
