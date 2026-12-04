"use client";
import { useEffect, useRef, useState } from "react";

export default function NavLinks({ items }: { items: { label: string; href: string }[] }) {
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ x: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const lockUntil = useRef(0);

  useEffect(() => {
    let frame = 0;
    let settle: number | undefined;
    function update() {
      frame = 0;
      if (Date.now() < lockUntil.current) return;
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const { href } of items) {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= line) current = href;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? items[items.length - 1].href : current);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
      // While a clicked link is scrolling into place, keep its pill; release once scrolling stops.
      window.clearTimeout(settle);
      settle = window.setTimeout(() => { lockUntil.current = 0; update(); }, 180);
    }
    function onUserInput() { lockUntil.current = 0; }
    function onHash() { if (items.some((i) => i.href === location.hash)) setActive(location.hash); }
    // Any in-page link (including "Let's connect" and "View work") moves the pill at once.
    function onClick(event: MouseEvent) {
      const href = (event.target as Element).closest?.('a[href^="#"]')?.getAttribute("href");
      if (!href) return;
      if (href === "#top" || items.some((i) => i.href === href)) {
        lockUntil.current = Date.now() + 2000;
        setActive(href === "#top" ? "" : href);
        window.clearTimeout(settle);
        settle = window.setTimeout(() => { lockUntil.current = 0; update(); }, 600);
      }
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onUserInput, { passive: true });
    window.addEventListener("touchstart", onUserInput, { passive: true });
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("touchstart", onUserInput);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [items]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    function place() {
      const link = nav!.querySelector<HTMLElement>('[aria-current="location"]');
      if (!link) return setPill((p) => ({ ...p, width: 0 }));
      setPill({ x: link.offsetLeft, width: link.offsetWidth });
      // On narrow screens, keep the highlighted link visible without moving the page.
      if (link.offsetLeft < nav!.scrollLeft || link.offsetLeft + link.offsetWidth > nav!.scrollLeft + nav!.clientWidth) {
        nav!.scrollLeft = link.offsetLeft - (nav!.clientWidth - link.offsetWidth) / 2;
      }
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    document.fonts?.ready.then(place);
    return () => observer.disconnect();
  }, [active]);

  return (
    <nav ref={navRef} aria-label="Main" className="nav-links">
      <span aria-hidden="true" className="nav-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.width, opacity: pill.width ? 1 : 0 }} />
      {items.map((n) => (
        <a key={n.href} href={n.href} aria-current={active === n.href ? "location" : undefined} className="nav-link">{n.label}</a>
      ))}
    </nav>
  );
}
