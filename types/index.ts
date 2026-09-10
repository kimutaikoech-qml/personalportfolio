export type ProjectStatus = "planning" | "building" | "published";

export interface Project {
  title: string;
  slug: string;
  description: string;
  problem: string;
  solution: string;
  architecture?: string;
  technologies: string[];
  challenges?: string;
  learnings?: string;
  screenshots?: string[];
  image?: string;
  github?: string;
  liveDemo?: string;
  featured: boolean;
  status: ProjectStatus;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export type LearningStatus = "learning" | "planned" | "completed";

export interface LearningMilestone {
  title: string;
  status: LearningStatus;
  description: string;
}
