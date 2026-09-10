export function SectionHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description?: string }) {
  return <div className="mb-12 grid gap-5 md:grid-cols-[1fr_2fr]"><p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">{number} / {eyebrow}</p><div><h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>{description && <p className="mt-4 max-w-2xl leading-7 text-zinc-400">{description}</p>}</div></div>;
}
