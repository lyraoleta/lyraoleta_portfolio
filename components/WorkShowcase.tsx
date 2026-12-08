"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from "react";
import type { Project } from "@/data/portfolio";

const cardThemes = ["work-card-artwork-1", "work-card-artwork-2", "work-card-artwork-3", "work-card-artwork-4"];
const categories: Project["category"][] = [
  "Information design",
  "Print and apparel",
  "Social Media",
  "Brand identity",
];
const filterCategories: Array<"All" | Project["category"]> = ["All", ...categories];

export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | Project["category"]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageZoom, setImageZoom] = useState(1);
  const [imagePan, setImagePan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startPan: { x: number; y: number };
  } | null>(null);
  const didDragRef = useRef(false);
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

  useEffect(() => {
    setImageZoom(1);
    setImagePan({ x: 0, y: 0 });
    setIsDragging(false);
    dragRef.current = null;
    didDragRef.current = false;
  }, [selectedProject, activeImageIndex]);

  function clampPan(offset: { x: number; y: number }, zoom: number) {
    const bounds = imageWrapRef.current?.getBoundingClientRect();
    const image = imageRef.current;
    if (!bounds || !image?.naturalWidth || !image.naturalHeight) return offset;

    const fitScale = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const maxX = Math.max(0, (image.naturalWidth * fitScale * zoom - bounds.width) / 2);
    const maxY = Math.max(0, (image.naturalHeight * fitScale * zoom - bounds.height) / 2);

    return {
      x: Math.max(-maxX, Math.min(maxX, offset.x)),
      y: Math.max(-maxY, Math.min(maxY, offset.y)),
    };
  }

  function focalPoint(clientX: number, clientY: number) {
    const bounds = imageWrapRef.current?.getBoundingClientRect();
    if (!bounds) return { x: 0, y: 0 };
    return {
      x: clientX - bounds.left - bounds.width / 2,
      y: clientY - bounds.top - bounds.height / 2,
    };
  }

  function zoomTo(nextZoom: number, focal = { x: 0, y: 0 }) {
    const zoom = Math.max(1, Math.min(4, nextZoom));
    const ratio = zoom / imageZoom;
    const pan = zoom === 1
      ? { x: 0, y: 0 }
      : clampPan({
        x: focal.x - (focal.x - imagePan.x) * ratio,
        y: focal.y - (focal.y - imagePan.y) * ratio,
      }, zoom);

    setImageZoom(zoom);
    setImagePan(pan);
  }

  function resetImageView() {
    setImageZoom(1);
    setImagePan({ x: 0, y: 0 });
    setIsDragging(false);
    dragRef.current = null;
    didDragRef.current = false;
  }

  function handleImageClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (event.target instanceof Element && event.target.closest(".work-modal-zoom-controls")) return;

    const focal = focalPoint(event.clientX, event.clientY);
    zoomTo(imageZoom > 1 ? 1 : 2, focal);
  }

  function handleImageWheel(event: ReactWheelEvent<HTMLDivElement>) {
    event.preventDefault();
    const focal = focalPoint(event.clientX, event.clientY);
    zoomTo(imageZoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15), focal);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (imageZoom <= 1 || event.button !== 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPan: imagePan,
    };
    didDragRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) didDragRef.current = true;
    setImagePan(clampPan({
      x: drag.startPan.x + deltaX,
      y: drag.startPan.y + deltaY,
    }, imageZoom));
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function closeProject() {
    resetImageView();
    setSelectedProject(null);
    setActiveImageIndex(0);
  }

  return (
    <div className="work-showcase">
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
          <li key={project.title} data-scroll-reveal="">
            <button
              type="button"
              data-spotlight=""
              className="work-card interactive-card"
              aria-haspopup="dialog"
              aria-label={`View project details: ${project.title}`}
              onClick={() => {
                resetImageView();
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
                <span aria-hidden="true" className="work-card-index">0{index + 1}</span>
              </span>

              <span className="work-card-copy">
                <span className="work-card-type">{project.category}</span>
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
            <div className="work-modal-preloads" aria-hidden="true">
              {selectedProject.galleryImages.map((image) => (
                <Image
                  key={image}
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1100px) 70vw, 100vw"
                  loading="eager"
                />
              ))}
            </div>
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
              <div
                ref={imageWrapRef}
                className={`work-modal-image-wrap${imageZoom > 1 ? " is-zoomed" : ""}${isDragging ? " is-dragging" : ""}`}
                onClick={handleImageClick}
                onWheel={handleImageWheel}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
              >
                <Image
                  key={activeImage}
                  ref={imageRef}
                  src={activeImage}
                  alt={`${selectedProject.title}, image ${activeImageIndex + 1} of ${selectedProject.galleryImages.length}`}
                  fill
                  sizes="(min-width: 1100px) 70vw, 100vw"
                  className="work-modal-image"
                  style={{ transform: `translate3d(${imagePan.x}px, ${imagePan.y}px, 0) scale(${imageZoom})` }}
                  draggable={false}
                  loading="eager"
                  priority
                />
                <div
                  className="work-modal-zoom-controls"
                  role="group"
                  aria-label="Image zoom controls"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    aria-label="Zoom out"
                    disabled={imageZoom <= 1}
                    onClick={() => zoomTo(imageZoom / 1.25)}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    aria-label="Reset zoom"
                    disabled={imageZoom === 1 && imagePan.x === 0 && imagePan.y === 0}
                    onClick={resetImageView}
                  >
                    {Math.round(imageZoom * 100)}%
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    disabled={imageZoom >= 4}
                    onClick={() => zoomTo(imageZoom * 1.25)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="work-modal-gallery-controls">
                <button
                  type="button"
                  className="work-modal-nav"
                  aria-label="Previous image"
                  disabled={activeImageIndex === 0}
                  onClick={() => {
                    resetImageView();
                    setActiveImageIndex((index) => Math.max(0, index - 1));
                  }}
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
                  onClick={() => {
                    resetImageView();
                    setActiveImageIndex((index) =>
                      Math.min(selectedProject.galleryImages.length - 1, index + 1)
                    );
                  }}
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
                    onClick={() => {
                      resetImageView();
                      setActiveImageIndex(index);
                    }}
                  >
                    <span className="work-modal-thumbnail-image">
                      <Image src={image} alt="" fill sizes="6rem" loading="eager" />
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
