import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { focus } from "@/data/focus";
import { SectionHeading } from "./SectionHeading";

export function CurrentFocus() {
  return <section id="focus" className="section-shell"><ScrollReveal><SectionHeading number="01" eyebrow="Current focus" title="Learning with intention." description="Currently building my skills one project at a time." /><div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">{focus.map((item, index) => <div key={item} className="group flex min-h-32 items-end justify-between border-b border-r border-white/10 p-5 transition-colors hover:bg-white/[0.025]"><div><span className="font-mono text-xs text-zinc-600">0{index + 1}</span><h3 className="mt-8 text-lg text-zinc-200">{item}</h3></div><ArrowUpRight size={17} className="text-zinc-700 transition-colors group-hover:text-teal-300" /></div>)}</div></ScrollReveal></section>;
}
