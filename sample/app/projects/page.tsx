"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import { projectFilters, projects } from "@/lib/content";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const wideProject = filteredProjects.find((p) => p.layout === "wide");
  const halfProjects = filteredProjects.filter((p) => p.layout === "half");

  return (
    <div className="theme-dark bg-background text-on-surface selection:bg-secondary selection:text-on-secondary">
      <Nav variant="dark" />

      <main className="pb-[120px] pt-32">
        <section className="mx-auto mb-24 max-w-[1280px] px-6 md:px-16">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-8">
              <h1 className="mb-8 font-display-lg text-display-lg">
                Selected
                <br />
                Works
              </h1>
            </div>
          </div>
        </section>

        <section className="mx-auto mb-16 max-w-[1280px] px-6 md:px-16">
          <div className="flex flex-wrap items-center gap-8 border-b border-outline-variant/10 pb-4">
            {projectFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`filter-btn py-2 font-label-sm text-label-sm uppercase tracking-widest transition-all ${
                  activeFilter === filter.id
                    ? "active font-bold text-secondary"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-6 md:px-16">
          <div className="grid grid-cols-12 gap-x-8 gap-y-24">
            {wideProject && (
              <div className="project-card group col-span-12 cursor-pointer">
                <div className="relative mb-8 aspect-[21/9] overflow-hidden bg-surface-container">
                  <img
                    src={wideProject.image}
                    alt={wideProject.imageAlt}
                    className="project-image h-full w-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
                </div>
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-12 md:col-span-4">
                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                      01 / {wideProject.categoryLabel}
                    </span>
                    <h2 className="mt-2 font-headline-lg text-headline-lg">
                      {wideProject.title}
                    </h2>
                  </div>
                  <div className="col-span-12 md:col-span-6 md:col-start-6">
                    <p className="mb-6 font-body-lg text-body-lg text-on-surface-variant">
                      {wideProject.description}
                    </p>
                    <div className="flex gap-4">
                      {wideProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-surface-container px-3 py-1 font-label-sm text-label-sm text-on-surface-variant"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {halfProjects.map((project, index) => (
              <div
                key={project.id}
                className="project-card group col-span-12 cursor-pointer md:col-span-6"
              >
                <div className="relative mb-8 aspect-[16/10] overflow-hidden bg-surface-container">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-image h-full w-full object-cover transition-transform duration-700"
                  />
                </div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                  {String(index + 2).padStart(2, "0")} / {project.categoryLabel}
                </span>
                <h2 className="mt-2 font-headline-md text-headline-md">
                  {project.title}
                </h2>
                <p className="mt-4 mb-6 font-body-md text-body-md text-on-surface-variant">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-surface-container px-3 py-1 font-label-sm text-label-sm text-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter variant="dark" />
    </div>
  );
}
