"use client";

import { useEffect, useRef, useState } from "react";
import { sections as links } from "@/content";
import { Monogram } from "./Monogram";

export function Header({ email }: { email: string }) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const hero = document.getElementById("inicio");
    if (hero) observer.observe(hero);
    for (const link of links) {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Escape closes the phone menu and gives the focus back to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Slide the highlight under the link of the section on screen.
  useEffect(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return;
    const current = navRef.current?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!current) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.opacity = "1";
    indicator.style.width = `${current.offsetWidth}px`;
    indicator.style.transform = `translateX(${current.offsetLeft}px)`;
  }, [active]);

  return (
    <header className="hd">
      <div className={`hd-bar${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <a className="hd-brand" href="#inicio" onClick={() => setOpen(false)}>
          <span className="hd-mono" aria-hidden="true">
            <Monogram />
          </span>
          <span className="hd-name">Esteban Jiménez</span>
        </a>

        <nav className="hd-nav" id="menu" aria-label="Secciones" ref={navRef}>
          <span className="hd-indicator" ref={indicatorRef} aria-hidden="true" />
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="hd-cta" href={`mailto:${email}`}>
          Escribime
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="hd-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <span className="hd-burger" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
