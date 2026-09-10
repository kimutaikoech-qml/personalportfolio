import { experience } from "@/data/experience";
import { EmptyExperience } from "./EmptyExperience";

export function ExperienceTimeline() { if (!experience.length) return <EmptyExperience />; return <div>{experience.map(item => <article key={`${item.organization}-${item.role}`} className="grid gap-4 border-t border-white/10 py-8 sm:grid-cols-[1fr_2fr]"><div><p className="text-zinc-100">{item.role}</p><p className="mt-1 text-sm text-zinc-500">{item.organization} · {item.period}</p></div><p className="leading-7 text-zinc-400">{item.description}</p></article>)}</div>; }
