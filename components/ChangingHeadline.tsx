"use client";

import { useEffect, useState } from "react";

const headlines = [
  ["Your brand,", "clearly seen."],
  ["Visuals that", "stay in sync."],
  ["Design help", "saves you time."],
];

export default function ChangingHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval: ReturnType<typeof setInterval> | undefined;

    function updateInterval() {
      if (interval) clearInterval(interval);
      interval = undefined;
      if (motionPreference.matches || document.documentElement.dataset.motion === "paused") return;
      interval = setInterval(() => setIndex((current) => (current + 1) % headlines.length), 4200);
    }

    const observer = new MutationObserver(updateInterval);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    motionPreference.addEventListener("change", updateInterval);
    updateInterval();

    return () => {
      if (interval) clearInterval(interval);
      observer.disconnect();
      motionPreference.removeEventListener("change", updateInterval);
    };
  }, []);

  return (
    <h1 id="hero-title" className="hero-headline font-display font-semibold">
      <span className="sr-only">Your brand, clearly seen.</span>
      <span key={index} aria-hidden="true" className="hero-headline-visible">
        <span>{headlines[index][0]}</span>{" "}
        <em className="hero-headline-accent">{headlines[index][1]}</em>
      </span>
    </h1>
  );
}
