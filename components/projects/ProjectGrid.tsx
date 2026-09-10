import { projects } from "@/data/projects";
import { EmptyProjects } from "./EmptyProjects";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid() { return projects.length === 0 ? <EmptyProjects /> : <div className="grid gap-4 md:grid-cols-2">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>; }
