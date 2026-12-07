"use client";

import { useEffect } from "react";

const spotlightSelector = "[data-spotlight]";

export default function CardSpotlightTracker() {
  useEffect(() => {
    const root = document.documentElement;
    const hoverPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeCard: HTMLElement | null = null;

    function clearSpotlight() {
      if (!activeCard) return;
      delete activeCard.dataset.pointer;
      activeCard.style.removeProperty("--spotlight-x");
      activeCard.style.removeProperty("--spotlight-y");
      activeCard = null;
    }

    function updateSpotlight(event: PointerEvent) {
      if (!hoverPointer.matches || reducedMotion.matches || root.dataset.motion === "paused" || event.pointerType === "touch") {
        clearSpotlight();
        return;
      }

      const card = event.target instanceof Element
        ? event.target.closest<HTMLElement>(spotlightSelector)
        : null;
      if (card !== activeCard) {
        clearSpotlight();
        activeCard = card;
      }
      if (!card) return;

      const bounds = card.getBoundingClientRect();
      card.dataset.pointer = "on";
      card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
    }

    function clearWhenUnavailable() {
      if (!hoverPointer.matches || reducedMotion.matches || root.dataset.motion === "paused") {
        clearSpotlight();
      }
    }

    function clearOnPointerExit(event: PointerEvent) {
      if (!activeCard || (event.relatedTarget instanceof Node && activeCard.contains(event.relatedTarget))) return;
      clearSpotlight();
    }

    const motionObserver = new MutationObserver(clearWhenUnavailable);
    motionObserver.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    hoverPointer.addEventListener("change", clearWhenUnavailable);
    reducedMotion.addEventListener("change", clearWhenUnavailable);
    document.addEventListener("pointermove", updateSpotlight);
    document.addEventListener("pointerout", clearOnPointerExit);

    return () => {
      clearSpotlight();
      motionObserver.disconnect();
      hoverPointer.removeEventListener("change", clearWhenUnavailable);
      reducedMotion.removeEventListener("change", clearWhenUnavailable);
      document.removeEventListener("pointermove", updateSpotlight);
      document.removeEventListener("pointerout", clearOnPointerExit);
    };
  }, []);

  return null;
}
