import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import GlowCard from "./GlowCard";
import { projects, site, type Project } from "@/lib/data";

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.67.41.35.77 1.05.77 2.12v3.14c0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-3">
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          aria-label={`${project.title} source code`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-soft transition hover:border-accent/50 hover:text-white"
        >
          <GitHubIcon />
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          aria-label={`${project.title} live demo`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-soft transition hover:border-accent/50 hover:text-white"
        >
          <ExternalIcon />
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-soft"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <SectionHeading
        eyebrow="03 · Projects"
        title="Selected work"
        description="A few things I've designed, built, and shipped. Each one taught me something new."
      />

      {/* featured */}
      <div className="mb-6 grid gap-6 md:grid-cols-2">
        {featured.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.1}>
            <GlowCard className="group flex h-full flex-col rounded-3xl border border-line bg-card p-8">
              <div
                className="mb-6 flex h-44 items-end rounded-2xl p-5"
                style={{
                  background: `linear-gradient(135deg, ${project.accent}33, ${project.accent}0d 60%), radial-gradient(circle at 30% 20%, ${project.accent}40, transparent 60%)`,
                }}
              >
                <span
                  className="font-display text-5xl font-bold opacity-30 transition-opacity group-hover:opacity-60"
                  style={{ color: project.accent }}
                >
                  {String(projects.indexOf(project) + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mb-3 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
                <ProjectLinks project={project} />
              </div>
              <p className="mb-6 flex-1 leading-relaxed text-soft">{project.description}</p>
              <Tags tags={project.tags} />
            </GlowCard>
          </Reveal>
        ))}
      </div>

      {/* the rest */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {rest.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 0.1}>
            <GlowCard className="flex h-full flex-col rounded-3xl border border-line bg-card p-7">
              <div className="mb-3 flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-semibold">{project.title}</h3>
                <ProjectLinks project={project} />
              </div>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-soft">
                {project.description}
              </p>
              <Tags tags={project.tags} />
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 text-center">
        <a
          href={site.socials.github}
          className="inline-flex items-center gap-2 text-sm text-soft transition hover:text-white"
        >
          <GitHubIcon />
          See more on GitHub
        </a>
      </Reveal>
    </section>
  );
}
