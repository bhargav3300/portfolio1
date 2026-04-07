"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { startTransition, useDeferredValue, useMemo, useState } from "react";

import type { ProjectItem } from "@/data/portfolio";

type ProjectsSectionProps = {
  projects: ProjectItem[];
};

const categories = ["All", "Cloud", "Full Stack", "Frontend"] as const;

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const deferredCategory = useDeferredValue(activeCategory);

  const filteredProjects = useMemo(() => {
    if (deferredCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === deferredCategory);
  }, [deferredCategory, projects]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                startTransition(() => setActiveCategory(category));
              }}
              className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--accent)] text-slate-950"
                  : "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            layout
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="group flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--surface)_80%,transparent),color-mix(in_srgb,var(--surface-soft)_88%,transparent))] p-6 shadow-[0_28px_80px_rgba(3,7,18,0.24)]"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--accent-soft)]">
                  {project.category}
                </span>
                <div className="flex items-center gap-3 text-[var(--muted)]">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[var(--foreground)]"
                    aria-label={`Open live demo for ${project.title}`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[var(--foreground)]"
                    aria-label={`Open GitHub repository for ${project.title}`}
                  >
                    <FolderGit2 size={18} />
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                  {project.title}
                </h3>
                <p className="text-sm leading-7 text-[var(--muted)]">
                  {project.description}
                </p>
                <p className="text-sm font-medium leading-6 text-[var(--foreground)]">
                  {project.metrics}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[color:color-mix(in_srgb,var(--foreground)_10%,transparent)] px-3 py-1 text-xs text-[var(--foreground)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
