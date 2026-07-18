"use client";

import { motion } from "motion/react";
import { site, stats } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* background layers */}
      <div className="bg-grid absolute inset-0" />
      <motion.div
        aria-hidden
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-accent/20 blur-[140px]"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -50, 30, 0], y: [0, 25, -25, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-0 h-[420px] w-[420px] rounded-full bg-accent-2/15 blur-[140px]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16"
      >
        <motion.div variants={item} className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-sm text-soft">{site.availability}</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl"
        >
          {site.firstName} builds
          <br />
          <span className="text-gradient">across the stack.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-lg leading-relaxed text-soft"
        >
          {site.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group rounded-full bg-gradient-to-r from-accent to-accent-2 p-px transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="block rounded-full bg-base px-7 py-3 text-sm font-semibold transition-colors group-hover:bg-transparent">
              View my work
            </span>
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line px-7 py-3 text-sm font-semibold text-soft transition hover:border-accent/50 hover:text-white"
          >
            Get in touch
          </a>
          <a
            href={site.resumeUrl}
            download
            className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3 text-sm font-semibold text-soft transition hover:border-accent-2/60 hover:text-white"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="transition-transform group-hover:translate-y-0.5"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download resume
          </a>
        </motion.div>

        <motion.dl variants={item} className="mt-20 flex flex-wrap gap-x-14 gap-y-6">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-bold text-gradient">{s.value}</dd>
              <dd className="mt-1 text-sm text-soft">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-line p-1.5"
        >
          <div className="h-2 w-1 rounded-full bg-soft" />
        </motion.div>
      </motion.a>
    </section>
  );
}
