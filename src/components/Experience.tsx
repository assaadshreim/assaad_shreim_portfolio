import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import GlowCard from "./GlowCard";
import { experience, education, languages } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <SectionHeading
        eyebrow="04 · Experience"
        title="Where I've worked"
        description="My journey so far — the roles and teams that shaped how I build software."
      />

      <div className="relative ml-3 border-l border-line pl-10 md:ml-6">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${job.period}`} delay={i * 0.1} className="relative pb-14 last:pb-0">
            {/* timeline dot */}
            <span className="absolute -left-[45px] top-1.5 flex h-4 w-4 items-center justify-center md:-left-[45px]">
              <span className="absolute h-4 w-4 rounded-full bg-accent/25" />
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>

            <p className="font-mono text-sm text-accent">{job.period}</p>
            <h3 className="font-display mt-2 text-2xl font-semibold">
              {job.role}
              <span className="text-soft"> · {job.company}</span>
            </h3>
            <p className="mt-3 max-w-2xl text-soft">{job.description}</p>

            <ul className="mt-4 space-y-2">
              {job.highlights.map((h) => (
                <li key={h} className="flex max-w-2xl gap-3 text-sm leading-relaxed text-soft">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                  {h}
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-soft"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      {/* education & languages */}
      <div className="mt-20 grid gap-6 md:grid-cols-2">
        <Reveal>
          <GlowCard className="h-full rounded-3xl border border-line bg-card p-8">
            <p className="font-mono mb-4 text-sm uppercase tracking-widest text-accent">
              Education
            </p>
            {education.map((edu) => (
              <div key={edu.degree}>
                <h3 className="font-display text-xl font-semibold">{edu.degree}</h3>
                <p className="mt-1 text-sm text-soft">{edu.school}</p>
                <p className="font-mono mt-1 text-sm text-accent-2">{edu.period}</p>
                <p className="mt-4 text-sm leading-relaxed text-soft">{edu.description}</p>
              </div>
            ))}
          </GlowCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlowCard className="h-full rounded-3xl border border-line bg-card p-8">
            <p className="font-mono mb-4 text-sm uppercase tracking-widest text-accent">
              Languages
            </p>
            <ul className="space-y-4">
              {languages.map((lang) => (
                <li key={lang.name} className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-0">
                  <span className="font-display font-semibold">{lang.name}</span>
                  <span className="text-right text-sm text-soft">{lang.level}</span>
                </li>
              ))}
            </ul>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
