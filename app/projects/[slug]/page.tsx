import { notFound } from "next/navigation";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find(item => item.slug === params.slug);
  if (!project) notFound();
  const sections = [{ title: "Problem", body: project.problem }, { title: "Solution", body: project.solution }, { title: "Architecture", body: project.architecture }, { title: "Challenges", body: project.challenges }, { title: "What I learned", body: project.learnings }].filter(section => section.body);
  return <main className="section-shell min-h-screen pt-32"><span className="font-mono text-xs uppercase text-teal-400">{project.status}</span><h1 className="mt-5 max-w-4xl text-5xl font-semibold text-white sm:text-7xl">{project.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">{project.description}</p><div className="mt-10 flex gap-3">{project.github && <a href={project.github} className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-sm"><Github size={16} />GitHub</a>}{project.liveDemo && <a href={project.liveDemo} className="inline-flex items-center gap-2 bg-teal-300 px-4 py-2 text-sm text-black"><ExternalLink size={16} />Demo</a>}</div><div className="mt-24 max-w-4xl">{sections.map(section => <section key={section.title} className="grid gap-4 border-t border-white/10 py-10 sm:grid-cols-[1fr_2fr]"><h2 className="text-xl text-white">{section.title}</h2><p className="leading-7 text-zinc-400">{section.body}</p></section>)}</div></main>;
}
