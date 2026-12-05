import type { Metadata } from "next";
import { ProjectsArchive } from "@/components/sections/ProjectsArchive";
import { listProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "All Projects",
  description: "Complete archive of projects by Adham Baarigh — web, mobile, full stack, and technical experiments.",
};

// Proyek dibaca dari Supabase tiap request supaya perubahan admin langsung tampil.
export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await listProjects();
  return <ProjectsArchive projects={projects} />;
}
