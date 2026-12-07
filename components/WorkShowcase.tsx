"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/portfolio";

const cardThemes = ["work-card-artwork-1", "work-card-artwork-2", "work-card-artwork-3", "work-card-artwork-4"];
const categories: Project["category"][] = [
  "Information design",
  "Print and apparel",
  "Social and events",
  "Brand identity",
];
const filterCategories: Array<"All" | Project["category"]> = ["All", ...categories];

export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | Project["category"]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filteredProjects = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => activeCategory === "All" || project.category === activeCategory);
  const activeImage = selectedProject?.galleryImages[activeImageIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  function closeProject() {
    setSelectedProject(null);
    setActiveImageIndex(0);
  }

  return (
    <div className="work-showcase">
      <div className="work-intro">
        <p>Selected projects across information design, print, social campaigns and visual identity.</p>
        <p>Browse a category to find the kind of work you need.</p>
      </div>

      <div className="work-filters" role="group" aria-label="Filter work by category">
        {filterCategories.map((category) => {
          const count = category === "All"
            ? projects.length
            : projects.filter((project) => project.category === category).length;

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
            <button
              type="button"
              className="work-card"
              aria-haspopup="dialog"
              aria-label={`View project details: ${project.title}`}
              onClick={() => {
                setSelectedProject(project);
                setActiveImageIndex(0);
              }}
            >
              <span className={`work-card-artwork ${cardThemes[index % cardThemes.length]}`}>
                <Image
                  src={project.coverImage}
                  alt=""
                  fill
                  sizes="(min-width: 1100px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="work-card-image"
                />
                <span className="work-card-type">{project.category}</span>
                <span aria-hidden="true" className="work-card-index">0{index + 1}</span>
              </span>

              <span className="work-card-copy">
                <span className="work-card-eyebrow">Selected project</span>
                <span className="work-card-title">{project.title}</span>
                <span className="work-card-description">{project.summary}</span>
                {project.tools.length > 0 && (
                  <span className="work-card-highlights">
                    {project.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </span>
                )}
                <span className="work-card-link">
                  Explore project <span aria-hidden="true">↗</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="work-modal"
        aria-labelledby="work-modal-title"
        onCancel={(event) => {
          event.preventDefault();
          closeProject();
        }}
        onClose={closeProject}
      >
        {selectedProject && activeImage && (
          <div className="work-modal-content">
            <header className="work-modal-header">
              <div>
                <p className="work-modal-category">{selectedProject.category}</p>
                <h2 id="work-modal-title">{selectedProject.title}</h2>
              </div>
              <button
                type="button"
                className="work-modal-close"
                aria-label="Close project details"
                autoFocus
                onClick={closeProject}
              >
                <span aria-hidden="true">×</span>
              </button>
            </header>

            <div className="work-modal-gallery">
              <div className="work-modal-image-wrap">
                <Image
                  key={activeImage}
                  src={activeImage}
                  alt={`${selectedProject.title}, image ${activeImageIndex + 1} of ${selectedProject.galleryImages.length}`}
                  fill
                  sizes="(min-width: 1100px) 70vw, 100vw"
                  className="work-modal-image"
                  priority
                />
              </div>
              <div className="work-modal-gallery-controls">
                <button
                  type="button"
                  className="work-modal-nav"
                  aria-label="Previous image"
                  disabled={activeImageIndex === 0}
                  onClick={() => setActiveImageIndex((index) => Math.max(0, index - 1))}
                >
                  Previous
                </button>
                <p aria-live="polite" aria-atomic="true" className="work-modal-counter">
                  Image {activeImageIndex + 1} of {selectedProject.galleryImages.length}
                </p>
                <button
                  type="button"
                  className="work-modal-nav"
                  aria-label="Next image"
                  disabled={activeImageIndex === selectedProject.galleryImages.length - 1}
                  onClick={() => setActiveImageIndex((index) =>
                    Math.min(selectedProject.galleryImages.length - 1, index + 1)
                  )}
                >
                  Next
                </button>
              </div>
              <div className="work-modal-thumbnails" role="group" aria-label="Choose gallery image">
                {selectedProject.galleryImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className="work-modal-thumbnail"
                    aria-label={`Show image ${index + 1} of ${selectedProject.galleryImages.length}`}
                    aria-pressed={activeImageIndex === index}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <span className="work-modal-thumbnail-image">
                      <Image src={image} alt="" fill sizes="6rem" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <dl className="work-modal-details">
              <div>
                <dt>Context</dt>
                <dd>{selectedProject.context}</dd>
              </div>
              <div>
                <dt>Summary</dt>
                <dd>{selectedProject.summary}</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>{selectedProject.tools.join(", ")}</dd>
              </div>
              <div>
                <dt>Outcome</dt>
                <dd>{selectedProject.outcome}</dd>
              </div>
            </dl>
          </div>
        )}
      </dialog>
    </div>
  );
}
