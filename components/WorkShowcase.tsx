"use client";

import Image from "next/image";
import Cover from "@/components/Cover";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Project } from "@/data/portfolio";

const shortLabels = ["Info design", "Print", "Social", "Identity"];
const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const project = projects[activeIndex];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextIndex = activeIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (activeIndex + 1) % projects.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (activeIndex - 1 + projects.length) % projects.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = projects.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="work-showcase">
      <div className="work-tabs-wrap">
        <div className="work-tabs" role="tablist" aria-label="Work sample categories">
          <span
            aria-hidden="true"
            className="work-tab-highlight"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
          {projects.map((item, index) => (
            <button
              key={item.title}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={`work-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls={`work-panel-${index}`}
              aria-label={item.title}
              tabIndex={activeIndex === index ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={handleTabKeyDown}
              className="work-tab"
            >
              <span className="work-tab-number">0{index + 1}</span>
              <span>{shortLabels[index] ?? item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <article
        id={`work-panel-${activeIndex}`}
        role="tabpanel"
        aria-labelledby={`work-tab-${activeIndex}`}
        tabIndex={0}
        className="work-panel"
      >
        <div className={`work-artwork work-artwork-${activeIndex + 1}`}>
          {project.image ? (
            <Image
              src={project.image}
              alt={`Preview of ${project.title}`}
              fill
              sizes="(min-width: 768px) 36rem, 100vw"
              className="object-cover"
            />
          ) : (
            <>
              <div className="flex flex-wrap justify-between gap-2"><span className="work-label">{project.label}</span><span className="work-label">Styled preview</span></div>
              <div aria-hidden="true" className="relative flex h-60 items-center justify-center md:h-72">
                <span className="halo !inset-[8%] opacity-60" />
                <div className="float relative flex h-full w-full items-center justify-center"><Cover variant={activeIndex % 4} /></div>
              </div>
              <p aria-hidden="true" className="w-fit rounded-3xl bg-paper/95 px-5 py-3 font-display text-xl font-semibold text-ink">{project.highlights[0]}</p>
            </>
          )}
        </div>

        <div className="work-panel-copy">
          <p className="work-eyebrow">Selected sample <span>0{activeIndex + 1} / 0{projects.length}</span></p>
          <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{project.title}</h3>
          <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.18em] text-blue">What I did</p>
          <p className="mt-2 leading-relaxed text-ink/80">{project.did}</p>
          <ul aria-label="Featured pieces" className="my-6 flex flex-wrap gap-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="work-chip">{highlight}</li>
            ))}
          </ul>
          <a href={project.href} {...ext} className="work-link">
            View sample on Google Drive <span aria-hidden="true">↗</span>
            <span className="sr-only">: {project.title} (opens in a new tab)</span>
          </a>
        </div>
      </article>
    </div>
  );
}
