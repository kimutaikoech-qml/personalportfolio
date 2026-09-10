import { personal } from "@/data/personal";

export function About() { return <div className="grid gap-10 md:grid-cols-[1fr_2fr]"><p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">A brief introduction</p><div><p className="max-w-3xl text-2xl leading-relaxed text-zinc-200 sm:text-3xl">{personal.about}</p><p className="mt-8 max-w-xl leading-7 text-zinc-500">This space will evolve alongside the work: a clear record of what I&apos;m learning, building, and understanding more deeply.</p></div></div>; }
