"use client";

import { useEffect } from "react";

// Section choreography. Everything is visible by default; the class is only
// added once the browser has confirmed it can animate, and reduced motion
// skips the whole thing.
export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const root = document.documentElement;
    root.classList.add("fx-on");

    const hero = Array.from(document.querySelectorAll<HTMLElement>(".hero-copy > *"));
    hero.forEach((el, i) => {
      el.classList.add("fx");
      el.style.transitionDelay = `${120 + i * 90}ms`;
    });
    requestAnimationFrame(() => hero.forEach((el) => el.classList.add("fx-in")));

    const items = Array.from(
      document.querySelectorAll<HTMLElement>("section.block .container > *, .live-bars")
    ).filter((el) => !hero.includes(el));

    items.forEach((el, i) => {
      el.classList.add("fx");
      el.style.transitionDelay = `${Math.min(i % 5, 4) * 70}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fx-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return null;
}
