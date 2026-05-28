"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const facilities = [
  {
    title: "Co-working Space",
    description:
      "A high-tech, collaborative environment designed for synergy and deep work.",
    image: "/mockups/facility-coworking.png",
    accent: "cyan",
  },
  {
    title: "Manufacturing FabLab",
    description:
      "Advanced prototyping with 3D printing, robotics, and industrial-grade machinery.",
    image: "/mockups/facility-fablab.png",
    accent: "cyan",
  },
  {
    title: "Biological Innovations Lab",
    description:
      "A cutting-edge research space for biotech breakthroughs and scientific discovery.",
    image: "/mockups/facility-biolab.png",
    accent: "green",
  },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Infrastructure() {
  return (
    <section className="relative overflow-hidden bg-[#061b31] px-5 py-24 text-white sm:px-8 lg:px-16">
      <div className="pointer-events-none absolute left-1/4 top-1/4 size-96 rounded-full bg-[#bdf4ff]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 size-96 rounded-full bg-[#4ce346]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-16 max-w-3xl"
        >
          <h2 className="text-4xl font-black leading-tight tracking-normal text-[#e0e3e5] sm:text-6xl">
            Infrastructure & Facilities
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#c4c6cf] sm:text-2xl">
            State-of-the-art environments designed to accelerate your startup
            from concept to tangible reality.
          </p>
        </motion.header>

        <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-8 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {facilities.map((facility, index) => (
            <FacilityCard
              key={facility.title}
              facility={facility}
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type Facility = (typeof facilities)[number];

type FacilityCardProps = {
  facility: Facility;
  delay: number;
};

function FacilityCard({ facility, delay }: FacilityCardProps) {
  const isGreen = facility.accent === "green";
  const headingColor = isGreen ? "text-[#4ce346]" : "text-[#afc8f0]";
  const linkColor = isGreen ? "text-[#4ce346]" : "text-[#9cf0ff]";
  const hoverBorder = isGreen
    ? "hover:border-[#4ce346]/50"
    : "hover:border-[#9cf0ff]/50";

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={`group relative flex min-w-[300px] snap-center flex-col overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.05] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 ${hoverBorder}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 transition-colors ${
          isGreen
            ? "bg-[#4ce346]/0 group-hover:bg-[#4ce346]/5"
            : "bg-[#9cf0ff]/0 group-hover:bg-[#9cf0ff]/5"
        }`}
      />

      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={facility.image}
          alt={facility.title}
          fill
          sizes="(max-width: 768px) 300px, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101415] to-transparent opacity-80" />
      </div>

      <div className="relative z-10 flex min-h-[296px] flex-1 flex-col p-7">
        <h3
          className={`text-[28px] font-black leading-tight tracking-normal ${headingColor}`}
        >
          {facility.title}
        </h3>
        <p className="mt-5 flex-1 text-lg leading-8 text-[#d0d5df]">
          {facility.description}
        </p>
        <Link
          href="#"
          className={`mt-7 inline-flex items-center gap-3 text-sm font-black tracking-wider ${linkColor}`}
        >
          Explore Facility
          <ArrowRight
            size={18}
            strokeWidth={2.4}
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
