"use client";
import { useEffect, useState } from "react";

export default function MotionToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("motion") === "paused") setPaused(true);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "running";
  }, [paused]);

  function toggle() {
    setPaused(!paused);
    try {
      localStorage.setItem("motion", paused ? "running" : "paused");
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} className="motion-toggle">
      <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span> {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
