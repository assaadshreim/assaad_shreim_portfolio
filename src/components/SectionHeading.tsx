import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-14">
      <p className="font-mono text-sm tracking-widest text-accent uppercase mb-3">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-soft leading-relaxed">{description}</p>
      )}
    </Reveal>
  );
}
