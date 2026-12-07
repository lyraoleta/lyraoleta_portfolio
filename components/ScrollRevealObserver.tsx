"use client";

import { useEffect } from "react";

const revealSelector = "[data-scroll-reveal]";

export default function ScrollRevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    if (elements.length === 0) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    function showAll() {
      observer?.disconnect();
      elements.forEach((element) => {
        element.dataset.revealState = "complete";
      });
    }

    function onAnimationEnd(event: AnimationEvent) {
      if (event.animationName !== "scroll-focus-in" || !(event.target instanceof HTMLElement)) return;
      if (event.target.dataset.revealState === "revealing") {
        event.target.dataset.revealState = "complete";
      }
    }

    function onMotionPreferenceChange() {
      if (motionPreference.matches) showAll();
    }

    if (!("IntersectionObserver" in window) || motionPreference.matches || root.dataset.motion === "paused") {
      showAll();
      return;
    }

    observer = new IntersectionObserver((entries, currentObserver) => {
      if (motionPreference.matches || root.dataset.motion === "paused") {
        showAll();
        return;
      }

      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (!(entry.target instanceof HTMLElement)) return;
        const element = entry.target;
        element.dataset.revealState = "revealing";
        currentObserver.unobserve(element);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -48px 0px" });

    elements.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      const isInViewport = bounds.top < window.innerHeight - 48 && bounds.bottom > 0;
      if (isInViewport) {
        element.dataset.revealState = "complete";
      } else {
        element.dataset.revealState = "pending";
        observer?.observe(element);
      }
    });

    const motionObserver = new MutationObserver(() => {
      if (root.dataset.motion === "paused") showAll();
    });
    motionObserver.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    document.addEventListener("animationend", onAnimationEnd);

    return () => {
      observer?.disconnect();
      motionObserver.disconnect();
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      document.removeEventListener("animationend", onAnimationEnd);
    };
  }, []);

  return null;
}
