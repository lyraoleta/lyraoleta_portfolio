"use client";

import { useState } from "react";

type FAQ = { q: string; a: string };

export default function FaqAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  function toggle(index: number) {
    setOpenItems((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <div className="faq-grid">
      {faqs.map((faq, index) => {
        const isOpen = openItems.has(index);
        const answerId = `faq-answer-${index}`;
        return (
          <article key={faq.q} data-scroll-reveal="" data-spotlight="" className="faq-card glass interactive-card">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => toggle(index)}
                className="faq-question"
              >
                {faq.q}
                <span aria-hidden="true" className={`pill-amber grid size-9 shrink-0 place-items-center rounded-full text-2xl ${isOpen ? "faq-icon-open" : ""}`}>+</span>
              </button>
            </h3>
            <div
              id={answerId}
              className="faq-answer-grid"
              data-open={isOpen}
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className="faq-answer-content">
                <p className="px-5 pb-6 leading-relaxed sm:px-7">{faq.a}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
