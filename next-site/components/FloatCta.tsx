"use client";

import { useEffect } from "react";

// The mobile WhatsApp bubble only appears once the hero is behind you, so it
// never sits on top of a hero button.
export default function FloatCta() {
  useEffect(() => {
    const bubble = document.querySelector<HTMLElement>(".wa-float");
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!bubble || !hero) return;

    // The work section ends in two short lines of prose. The bubble sits on the
    // bottom edge of the viewport, so it cut the last line off; hide it whenever
    // the work section crosses the bubble's band.
    const prose = ["#work", "#shops", "#diagnostic"]
      .map((id) => document.querySelector<HTMLElement>(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const update = () => {
      const past = hero.getBoundingClientRect().bottom < 80;
      const band = window.innerHeight - 90;
      const overProse = prose.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < band && r.bottom > band;
      });
      bubble.classList.toggle("is-on", past && !overProse);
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
