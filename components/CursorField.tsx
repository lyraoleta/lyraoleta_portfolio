"use client";

import type { PointerEvent, ReactNode } from "react";

export default function CursorField({ children }: { children: ReactNode }) {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || document.documentElement.dataset.motion === "paused" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.dataset.pointer = "on";
    event.currentTarget.style.setProperty("--cursor-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--cursor-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div className="cursor-field" onPointerMove={move} onPointerLeave={(event) => { delete event.currentTarget.dataset.pointer; }}>
      <span aria-hidden="true" className="cursor-field-glow" />
      <div className="cursor-field-content">{children}</div>
    </div>
  );
}
