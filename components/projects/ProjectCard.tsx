import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return <Link href={`/projects/${project.slug}`} className="group block border border-white/10 p-6 transition-colors hover:border-teal-400/35"><div className="flex justify-between"><span className="font-mono text-xs uppercase text-teal-400">{project.status}</span><ArrowUpRight size={18} className="text-zinc-500 group-hover:text-white" /></div><h3 className="mt-16 text-2xl text-white">{project.title}</h3><p className="mt-3 leading-7 text-zinc-400">{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.technologies.map(tech => <span key={tech} className="border border-white/10 px-2 py-1 font-mono text-[11px] text-zinc-500">{tech}</span>)}</div></Link>;
}
