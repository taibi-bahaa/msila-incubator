"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";

export function CinematicBackground() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  const fastSpin = shouldReduceMotion
    ? undefined
    : { animation: "spin 28s linear infinite" };
  const slowSpin = shouldReduceMotion
    ? undefined
    : { animation: "spin 42s linear infinite reverse" };

  return (
    <div
      aria-hidden="true"
      data-cinematic-layer
      className="cinematic-background pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div data-cinematic-layer className="cinematic-grid absolute inset-0" />
      <svg
        viewBox="0 0 800 800"
        className="absolute -right-36 top-24 h-[620px] w-[620px] opacity-45 blur-[0.2px] sm:-right-20 lg:right-8"
      >
        <defs>
          <linearGradient id="cinematic-grad-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#32CD32" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <circle
          cx="400"
          cy="400"
          r="350"
          fill="none"
          stroke="url(#cinematic-grad-a)"
          strokeWidth="2"
          strokeDasharray="20 10"
        />
        <circle
          cx="400"
          cy="400"
          r="300"
          fill="none"
          stroke="url(#cinematic-grad-a)"
          strokeWidth="1"
          opacity="0.55"
        />
        <g style={fastSpin} className="origin-center">
          <path
            d="M 400 50 A 350 350 0 0 1 750 400"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
        <g style={slowSpin} className="origin-center">
          <path
            d="M 50 400 A 350 350 0 0 1 400 750"
            fill="none"
            stroke="#32CD32"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.68"
          />
        </g>
        <circle
          cx="400"
          cy="400"
          r="250"
          fill="none"
          stroke="white"
          strokeWidth="0.5"
          opacity="0.18"
        />
      </svg>
      <svg
        viewBox="0 0 800 800"
        className="absolute -bottom-48 -left-48 h-[560px] w-[560px] rotate-45 opacity-30"
      >
        <defs>
          <linearGradient id="cinematic-grad-b" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4CE346" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00DAF3" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <circle
          cx="400"
          cy="400"
          r="350"
          fill="none"
          stroke="url(#cinematic-grad-b)"
          strokeWidth="2"
          strokeDasharray="18 14"
        />
        <g style={slowSpin} className="origin-center">
          <path
            d="M 400 50 A 350 350 0 0 1 750 400"
            fill="none"
            stroke="#00DAF3"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.66"
          />
        </g>
      </svg>
      <div
        data-cinematic-layer
        className="cinematic-topwash absolute inset-x-0 top-0 h-56"
      />
      <div
        data-cinematic-layer
        className="cinematic-bottomwash absolute inset-x-0 bottom-0 h-72"
      />
    </div>
  );
}
