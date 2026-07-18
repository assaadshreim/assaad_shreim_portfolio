"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Reveal from "./Reveal";
import { site } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-32">
      {/* glow backdrop */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[160px]"
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="font-mono mb-4 text-sm uppercase tracking-widest text-accent">
            05 · Contact
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            Let&apos;s build something
            <br />
            <span className="text-gradient">great together.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-soft">
            I&apos;m currently seeking a junior software development role. Whether you have
            a position in mind, a project to discuss, or just want to say hi — my inbox is
            open.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href={`mailto:${site.email}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-gradient-to-r from-accent to-accent-2 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25"
          >
            Say hello
          </motion.a>
          <button
            onClick={copyEmail}
            className="rounded-full border border-line px-8 py-3.5 font-mono text-sm text-soft transition hover:border-accent/50 hover:text-white"
          >
            {copied ? "Copied! ✓" : site.email}
          </button>
        </Reveal>

        <Reveal delay={0.25} className="mt-12 flex items-center justify-center gap-6">
          {Object.entries(site.socials).map(([name, url]) => (
            <a
              key={name}
              href={url}
              className="text-sm capitalize text-soft underline-offset-4 transition hover:text-white hover:underline"
            >
              {name === "x" ? "X / Twitter" : name}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
