"use client";

import Image from "next/image";
import { useState } from "react";
import Cover from "@/components/Cover";
import type { Project } from "@/data/portfolio";

const cardThemes = ["work-card-artwork-1", "work-card-artwork-2", "work-card-artwork-3", "work-card-artwork-4"];
const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", ...new Set(projects.map((project) => project.label))];
  const filteredProjects = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => activeCategory === "All" || project.label === activeCategory);

  return (
    <div className="work-showcase">
      <div className="work-intro">
        <p>Selected projects across information design, print, social campaigns and visual identity.</p>
        <p>Browse a category to find the kind of work you need.</p>
      </div>

      <div className="work-filters" role="group" aria-label="Filter work by category">
        {categories.map((category) => {
          const count = category === "All"
            ? projects.length
            : projects.filter((project) => project.label === category).length;

          return (
            <button
              key={category}
              type="button"
              className="work-filter"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
              <span aria-hidden="true">{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
        {activeCategory !== "All" ? ` in ${activeCategory}` : ""}.
      </p>

      <ul className="work-grid">
        {filteredProjects.map(({ project, index }) => (
          <li key={project.title}>
            <a href={project.href} {...ext} className="work-card">
              <div className={`work-card-artwork ${cardThemes[index % cardThemes.length]}`}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`Preview of ${project.title}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="work-card-image"
                  />
                ) : (
                  <div aria-hidden="true" className="work-card-cover">
                    <Cover variant={index % cardThemes.length} />
                  </div>
                )}
                <span className="work-card-type">{project.label}</span>
                <span aria-hidden="true" className="work-card-index">0{index + 1}</span>
              </div>

              <div className="work-card-copy">
                <p className="work-card-eyebrow">Selected project</p>
                <h3>{project.title}</h3>
                <p className="work-card-description">{project.did}</p>
                <ul aria-label={`${project.title} highlights`} className="work-card-highlights">
                  {project.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                  {project.highlights.length > 3 && (
                    <li>+{project.highlights.length - 3} more</li>
                  )}
                </ul>
                <span className="work-card-link">
                  Explore project <span aria-hidden="true">↗</span>
                  <span className="sr-only">: {project.title} (opens in a new tab)</span>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
