"use client";

import { useEffect, useState } from "react";

const headlines = ["consistent", "cohesive", "recognizable"];

export default function ChangingHeadline() {
  const [index, setIndex] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval: ReturnType<typeof setInterval> | undefined;
    let dissolveTimeout: ReturnType<typeof setTimeout> | undefined;

    function updateInterval() {
      if (interval) clearInterval(interval);
      if (dissolveTimeout) clearTimeout(dissolveTimeout);
      interval = undefined;
      dissolveTimeout = undefined;
      if (motionPreference.matches || document.documentElement.dataset.motion === "paused") {
        setWordVisible(true);
        return;
      }

      interval = setInterval(() => {
        setWordVisible(false);
        dissolveTimeout = setTimeout(() => {
          setIndex((current) => (current + 1) % headlines.length);
          setWordVisible(true);
          dissolveTimeout = undefined;
        }, 520);
      }, 4200);
    }

    const observer = new MutationObserver(updateInterval);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    motionPreference.addEventListener("change", updateInterval);
    updateInterval();

    return () => {
      if (interval) clearInterval(interval);
      if (dissolveTimeout) clearTimeout(dissolveTimeout);
      observer.disconnect();
      motionPreference.removeEventListener("change", updateInterval);
    };
  }, []);

  return (
    <h1 id="hero-title" className="hero-headline font-display font-semibold">
      <span className="sr-only">Keep your content cohesive and recognizable.</span>
      <span aria-hidden="true" className="hero-headline-visible">
        <span>Keep your content{" "}</span>
        <span className="hero-headline-word-slot">
          <span className={`hero-headline-word${wordVisible ? "" : " is-dissolving"}`}>{headlines[index]}.</span>
        </span>
      </span>
    </h1>
  );
}
