"use client";

import { useEffect } from "react";

// The mobile WhatsApp bubble only appears once the hero is behind you, so it
// never sits on top of a hero button.
export default function FloatCta() {
  useEffect(() => {
    const bubble = document.querySelector<HTMLElement>(".wa-float");
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!bubble || !hero) return;

    const update = () => {
      const past = hero.getBoundingClientRect().bottom < 80;
      bubble.classList.toggle("is-on", past);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return null;
}
