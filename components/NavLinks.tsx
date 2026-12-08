"use client";
import { useEffect, useRef, useState } from "react";

export default function NavLinks({ items }: { items: { label: string; href: string }[] }) {
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ x: 0, width: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lockUntil = useRef(0);

  useEffect(() => {
    let frame = 0;
    let settle: number | undefined;
    function update() {
      frame = 0;
      if (Date.now() < lockUntil.current) return;
      const line = window.innerHeight * 0.35;
      let currentSectionId = "";
      for (const section of document.querySelectorAll<HTMLElement>("main section[id]")) {
        if (section.getBoundingClientRect().top <= line) currentSectionId = section.id;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = items.find(({ href }) => href === `#${currentSectionId}`)?.href ?? "";
      setActive(atEnd ? "" : current);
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
    if (!menuOpen) return;

    function closeOnOutside(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenuOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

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
  }, [active, menuOpen]);

  return (
    <div ref={menuRef} className="nav-container">
      <button
        ref={menuButtonRef}
        type="button"
        className="nav-menu-button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-5">
          {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <nav id="primary-navigation" ref={navRef} aria-label="Main" className="nav-links" data-open={menuOpen}>
        <span aria-hidden="true" className="nav-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.width, opacity: pill.width ? 1 : 0 }} />
        {items.map((n) => (
          <a key={n.href} href={n.href} aria-current={active === n.href ? "location" : undefined} className="nav-link" onClick={() => setMenuOpen(false)}>{n.label}</a>
        ))}
      </nav>
    </div>
  );
}
