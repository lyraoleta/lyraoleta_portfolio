"use client";
import { useEffect, useRef } from "react";

export default function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      if (root.dataset.motion === "paused") return;
      const box = el!.getBoundingClientRect();
      const travelled = window.innerHeight * 0.5 - box.top;
      const progress = Math.min(1, Math.max(0, travelled / box.height));
      el!.style.setProperty("--progress", String(progress));
      el!.style.setProperty("--spin", reduce.matches ? "0deg" : `${Math.round(progress * box.height * 0.6)}deg`);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    const motionObserver = new MutationObserver(() => {
      if (root.dataset.motion === "paused") {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      } else {
        schedule();
      }
    });
    motionObserver.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      motionObserver.disconnect();
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={ref} className="timeline">
      <div aria-hidden="true" className="timeline-track">
        <span className="timeline-fill" />
        <span className="timeline-marker"><svg viewBox="0 0 24 24"><path d="M12 0c1.4 7.2 4.8 10.600 12 12-7.200 1.400-10.600 4.800-12 12-1.400-7.200-4.800-10.600-12-12C7.200 10.600 10.600 7.200 12 0Z" /></svg></span>
      </div>
      {children}
    </div>
  );
}
