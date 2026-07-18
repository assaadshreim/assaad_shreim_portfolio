import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import GlowCard from "./GlowCard";
import { skillGroups, marqueeTech } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="02 · Skills"
          title="Tools I build with"
          description="A snapshot of the technologies I use day-to-day, across the full stack."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <GlowCard className="h-full rounded-2xl border border-line bg-card p-6">
                <div className="mb-4 text-2xl">{group.emoji}</div>
                <h3 className="font-display mb-4 text-lg font-semibold">{group.title}</h3>
                <ul className="space-y-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm text-soft">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* tech marquee */}
      <Reveal className="mt-20 overflow-hidden border-y border-line bg-surface/50 py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max gap-12">
          {[...marqueeTech, ...marqueeTech].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="font-mono text-sm tracking-wide text-soft whitespace-nowrap"
            >
              {tech}
              <span className="ml-12 text-accent">✦</span>
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
