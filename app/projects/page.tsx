import { ProjectGrid } from "@/components/projects/ProjectGrid";

export default function ProjectsPage() { return <main className="section-shell min-h-[80vh] pt-32"><p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">Projects</p><h1 className="mt-5 text-5xl font-semibold text-white">Selected work.</h1><p className="mb-14 mt-5 max-w-xl leading-7 text-zinc-400">A growing collection of practical work. Projects will appear here as they are built and published.</p><ProjectGrid /></main>; }
