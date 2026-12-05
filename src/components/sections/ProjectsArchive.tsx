"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechTagList } from "@/components/ui/TechTag";
import { formatProjectCategory, cn } from "@/lib/utils";
import { trackProjectView } from "@/lib/track";
import type { Project } from "@/types";

type Filter = "All" | string;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

interface Category {
  slug: string;
  name: string;
  color: string;
}

export function ProjectsArchive({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    // Ambil kategori unik dari proyek
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    setCategories(unique.map((slug) => ({ slug, name: formatProjectCategory(slug), color: "#7886A8" })));
  }, [projects]);

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section className="section-padding pt-32 md:pt-36 bg-background">
      <div className="container-wide">
        <SectionHeader
          label="ALL PROJECTS"
          heading="Everything I&apos;ve built."
          subheading="Arsip lengkap proyek web, mobile, dan eksperimen teknis — termasuk yang masih berupa latihan."
        />

        {/* filter kategori */}
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setFilter("All")}
            aria-pressed={filter === "All"}
            className={cn(
              "font-sans text-sm font-medium px-4 py-2 rounded-full border transition-all duration-base focus-ring",
              filter === "All"
                ? "bg-foreground text-background border-foreground"
                : "text-secondary border-border hover:border-border-hover hover:text-foreground"
            )}
          >
            Semua
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setFilter(c.slug)}
              aria-pressed={filter === c.slug}
              className={cn(
                "font-sans text-sm font-medium px-4 py-2 rounded-full border transition-all duration-base focus-ring",
                filter === c.slug
                  ? "bg-foreground text-background border-foreground"
                  : "text-secondary border-border hover:border-border-hover hover:text-foreground"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {`${visible.length} project${visible.length === 1 ? "" : "s"} shown`}
        </p>

        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg
              className="size-20 text-muted"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
            </svg>
            <p className="mt-6 font-sans text-lg font-medium text-foreground">
              Projek belum ada
            </p>
            <p className="mt-2 text-sm text-secondary">
              Silakan tunggu di pembaruan berikutnya.
            </p>
          </div>
        ) : (
        <motion.div
          key={filter}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          role="list"
          aria-label="Projects"
        >
          {visible.map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-border-hover"
              role="listitem"
            >
              {project.image && (
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={`${project.name} thumbnail`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-xs uppercase tracking-widest text-secondary">
                    {formatProjectCategory(project.category)}
                  </span>
                  <span aria-hidden="true" className="text-border">·</span>
                  <span aria-hidden="true" className="font-sans text-xs tabular-nums text-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-3 font-sans text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                  {project.name}
                </h3>

                <p className="mt-3 flex-1 text-secondary leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <TechTagList tags={project.techStack} plain maxVisible={5} className="mt-4" />

                <div className="mt-6 flex items-center gap-4 pt-4 border-t border-border">
                  <Link
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProjectView(project.id)}
                    className="flex items-center gap-1.5 font-sans text-sm font-medium text-secondary hover:text-accent transition-colors focus-ring"
                    aria-label={`View ${project.name} repository on GitHub`}
                  >
                    <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.305-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    Code
                  </Link>
                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectView(project.id)}
                      className="flex items-center gap-1.5 font-sans text-sm font-medium text-secondary hover:text-accent transition-colors focus-ring"
                      aria-label={`View ${project.name} live demo`}
                    >
                      Live
                      <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        )}

        <div className="mt-12">
          <Link
            href="/"
            className="font-sans text-sm font-medium text-foreground hover:text-accent transition-colors focus-ring"
          >
            ← Back home
          </Link>
        </div>
      </div>
    </section>
  );
}