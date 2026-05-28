"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const navItems = ["Programs", "Mentors", "Directory", "News"];

const trustStats = [
  { value: "50+", label: "Startups Funded" },
  { value: "$10M", label: "Capital Raised" },
  { value: "120", label: "Expert Mentors" },
  { value: "95%", label: "Success Rate" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function HeroAndStats() {
  return (
    <section className="relative overflow-hidden bg-[#061b31] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src="/mockups/architectural-motif.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(0,227,253,0.18),transparent_34%),radial-gradient(circle_at_20%_82%,rgba(76,227,70,0.08),transparent_30%)]" />

      <header className="relative z-20 border-b border-white/10 bg-[#061b31]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-16">
          <Link
            href="/"
            className="text-2xl font-black tracking-normal text-[#b9cdf0] sm:text-[28px]"
          >
            UniIncubator
          </Link>
          <nav className="hidden items-center gap-8 text-base font-semibold text-[#a9b7cc] md:flex">
            {navItems.map((item) => (
              <Link
                key={item}
                href="#"
                className={
                  item === "Programs"
                    ? "border-b-2 border-[#9cf0ff] pb-2 text-[#9cf0ff]"
                    : "transition-colors hover:text-[#9cf0ff]"
                }
              >
                {item}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden text-sm font-black text-white transition-colors hover:text-[#9cf0ff] sm:inline-flex">
              EN/AR
            </button>
            <Link
              href="/login"
              className="rounded-full bg-gradient-to-r from-[#9cf0ff] to-[#00daf3] px-5 py-2.5 text-sm font-black text-[#001f24] shadow-[0_0_20px_rgba(0,218,243,0.18)] transition hover:shadow-[0_0_28px_rgba(0,218,243,0.42)]"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-36 lg:px-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mx-auto max-w-[768px] overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-14 lg:p-16"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="mb-7 inline-flex rounded-full border border-[#4ce346]/30 bg-[#002501]/35 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#4ce346]"
          >
            Future-Ready Ambition
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="text-[32px] font-black leading-[1.1] tracking-normal text-white sm:text-5xl"
          >
            Your First Step to{" "}
            <span className="block bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] bg-clip-text text-transparent">
              Innovation and Success
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
            className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#c4c6cf] sm:text-lg"
          >
            Nurturing the next generation of visionary entrepreneurs with
            world-class mentorship and institutional backing.
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
            className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <Link
              href="/login"
              className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#00daf3] to-[#9cf0ff] px-8 text-sm font-black text-black shadow-[0_0_24px_rgba(0,218,243,0.28)] transition hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(0,218,243,0.52)] sm:w-auto"
            >
              Access BISpace
              <ArrowRight size={20} strokeWidth={2.4} aria-hidden="true" />
            </Link>
            <Link
              href="/apply"
              className="inline-flex h-14 w-full items-center justify-center rounded-full border border-[#9cf0ff]/30 bg-white/[0.035] px-8 text-sm font-black text-white backdrop-blur-xl transition hover:border-[#9cf0ff] hover:bg-[#9cf0ff]/10 sm:w-auto"
            >
              Submit Project
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}
            className="mt-16 grid grid-cols-2 gap-5 border-t border-white/10 pt-9 sm:grid-cols-4"
          >
            {trustStats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black text-[#00daf3]">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs font-bold text-[#c4c6cf]">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative overflow-hidden rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.055] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_50px_rgba(0,218,243,0.04)] backdrop-blur-2xl md:col-span-2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#00daf3]/5 to-[#4ce346]/5" />
            <div className="relative z-10 flex flex-col items-center justify-between gap-8 sm:flex-row">
              <StatBlock
                value="39"
                label="Active Projects"
                valueClassName="text-[#52dcff]"
              />
              <div className="flex flex-col items-center">
                <div className="relative grid size-20 place-items-center rounded-full border-4 border-dashed border-[#9cf0ff]/25">
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-b-[#4ce346] border-t-[#00daf3]" />
                  <span className="text-xl font-black">1:1</span>
                </div>
                <p className="mt-4 max-w-24 text-center text-xs font-black uppercase leading-4 tracking-wider text-[#00daf3]">
                  Project-Patent Ratio
                </p>
              </div>
              <StatBlock
                value="39"
                label="Registered Patents"
                valueClassName="text-[#4ce346]"
              />
            </div>
          </motion.div>

          <StatsCard value="61" label="Incubated Students" delay={0.08} />
          <StatsCard value="26" label="Decree 1275 Startups" delay={0.16} />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
          className="mt-16 border-t border-white/10 pt-8 text-center"
        >
          <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[#c4c6cf]">
            Institutional Backing & Partners
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 sm:gap-16">
            <LogoCard src="/mockups/bis-logo.png" alt="BIS logo" />
            <LogoCard
              src="/mockups/incubator-logo.png"
              alt="Incubateur Universite de M'Sila logo"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type StatBlockProps = {
  value: string;
  label: string;
  valueClassName: string;
};

function StatBlock({ value, label, valueClassName }: StatBlockProps) {
  return (
    <div className="text-center">
      <div className={`text-5xl font-black sm:text-[52px] ${valueClassName}`}>
        {value}
      </div>
      <div className="mt-3 text-sm font-black uppercase tracking-wider text-[#c4c6cf]">
        {label}
      </div>
    </div>
  );
}

type StatsCardProps = {
  value: string;
  label: string;
  delay: number;
};

function StatsCard({ value, label, delay }: StatsCardProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className="flex min-h-[204px] flex-col items-center justify-center rounded-xl border border-white/10 border-l-white/20 border-t-white/20 bg-white/[0.045] p-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl"
    >
      <div className="text-5xl font-black text-white sm:text-[52px]">
        {value}
      </div>
      <div className="mt-4 text-sm font-black uppercase tracking-wider text-[#c4c6cf]">
        {label}
      </div>
    </motion.div>
  );
}

type LogoCardProps = {
  src: string;
  alt: string;
};

function LogoCard({ src, alt }: LogoCardProps) {
  return (
    <div className="grid h-24 w-32 place-items-center rounded-xl bg-white p-3 shadow-xl transition-transform hover:scale-105">
      <Image
        src={src}
        alt={alt}
        width={104}
        height={72}
        className="max-h-20 w-auto object-contain"
      />
    </div>
  );
}
