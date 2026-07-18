import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import PhotoFrame from "./PhotoFrame";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <SectionHeading eyebrow="01 · About" title="A bit about me" />

      <div className="grid gap-14 md:grid-cols-[1fr_1.4fr]">
        {/* portrait — drop your photo at public/me.jpg and it appears automatically */}
        <Reveal>
          <PhotoFrame />
        </Reveal>

        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="mb-5 leading-relaxed text-soft">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {about.facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-line bg-surface p-4">
                  <dt className="text-xs uppercase tracking-wider text-soft">{f.label}</dt>
                  <dd className="mt-1 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
