import { HeroAndStats } from "@/components/sections/hero-and-stats";
import { Infrastructure } from "@/components/sections/infrastructure";

export default function Home() {
  return (
    <main className="bg-[#061b31]">
      <HeroAndStats />
      <Infrastructure />
    </main>
  );
}
