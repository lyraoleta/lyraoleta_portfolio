"use client";
import { useEffect, useRef } from "react";

// Full-bleed floating light for the hero, with a soft aura that trails a mouse pointer.
export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const hero = layer?.parentElement;
    if (!layer || !hero) return;
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let seen = false;

    function paint() {
      if (!allowed.matches || document.documentElement.dataset.motion === "paused") {
        frame = 0;
        return;
      }
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      const box = hero!.getBoundingClientRect();
      layer!.style.setProperty("--x", `${x}px`);
      layer!.style.setProperty("--y", `${y}px`);
      layer!.style.setProperty("--px", String(x / box.width - 0.5));
      layer!.style.setProperty("--py", String(y / box.height - 0.5));
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(paint) : 0;
    }
    function move(event: PointerEvent) {
      if (!allowed.matches || event.pointerType === "touch" || document.documentElement.dataset.motion === "paused") return;
      const box = hero!.getBoundingClientRect();
      targetX = event.clientX - box.left;
      targetY = event.clientY - box.top;
      if (!seen) { x = targetX; y = targetY; seen = true; }
      layer!.dataset.pointer = "on";
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function leave() { delete layer!.dataset.pointer; }

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    allowed.addEventListener("change", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      allowed.removeEventListener("change", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="aura hero-backdrop">
      <span className="wash wash-a" />
      <span className="wash wash-b" />
      <span className="wash wash-c" />
      <span className="organic organic-a" />
      <span className="organic organic-b" />
      <span className="cursor-aura" />
      <span className="parallax parallax-near"><span className="shape shape-ring" /></span>
      <span className="parallax parallax-far"><span className="shape shape-pebble" /></span>
    </div>
  );
}
