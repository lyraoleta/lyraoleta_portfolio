"use client";

import { useEffect } from "react";

export default function ScrollAtmosphere() {
  useEffect(() => {
    const root = document.documentElement;
    let idleTimer: number | undefined;
    let frame = 0;

    function updateProgress() {
      frame = 0;
      const scrollable = root.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      root.style.setProperty("--scroll-progress", String(progress));
      root.style.setProperty("--ambient-position", `${Math.round(progress * 100)}%`);
    }

    function onScroll() {
      root.dataset.scrollState = "active";
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        root.dataset.scrollState = "idle";
      }, 160);
    }

    function onResize() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    }

    updateProgress();
    root.dataset.scrollState = "idle";
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(idleTimer);
      if (frame) window.cancelAnimationFrame(frame);
      delete root.dataset.scrollState;
      root.style.removeProperty("--scroll-progress");
      root.style.removeProperty("--ambient-position");
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="scroll-glow" />
      <div aria-hidden="true" className="scroll-progress" />
    </>
  );
}
