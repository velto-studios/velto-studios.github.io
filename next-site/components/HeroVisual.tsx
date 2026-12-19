"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

// The 3D system only loads on a desktop-sized screen with motion allowed and
// no data saver. Everywhere else the hero stays a clean typographic panel.
export default function HeroVisual() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 900px)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    const slow = Boolean(conn && (conn.saveData || /(^|-)2g/.test(conn.effectiveType || "")));
    setOn(!reduce && !small && !slow);
  }, []);

  if (!on) return null;
  return <HeroScene />;
}
