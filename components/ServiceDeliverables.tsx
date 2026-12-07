"use client";

import { useState } from "react";

export default function ServiceDeliverables({ items, id }: { items: string[]; id: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = `deliverables-${id}`;

  return (
    <div className="service-details mt-auto">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setIsOpen((open) => !open)}
        className="service-details-trigger"
      >
        Explore deliverables
        <span aria-hidden="true" className={isOpen ? "service-details-icon-open" : ""}>+</span>
      </button>
      <div id={answerId} className="service-answer" data-open={isOpen} aria-hidden={!isOpen} inert={!isOpen}>
        <div className="service-answer-inner">
          <ul className="mt-4 flex flex-wrap gap-2 pb-1">
            {items.map((item) => <li key={item} className="rounded-full border border-current/30 bg-current/5 px-3 py-1 text-base font-semibold">{item}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
