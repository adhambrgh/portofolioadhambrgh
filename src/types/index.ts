export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: "web" | "mobile" | "fullstack" | "experiment";
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  order: number;
  views: number;
}
