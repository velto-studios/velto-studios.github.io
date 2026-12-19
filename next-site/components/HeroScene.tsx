"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COLS = 13;
const ROWS = 20;
const W = 2.6;
const H = 3.8;

type Slab = { group: THREE.Group; dots: THREE.Points; lines: THREE.LineSegments };

function makeSlab(side: -1 | 1): Slab {
  const verts: THREE.Vector3[] = [];
  const pts: number[] = [];
  const seg: number[] = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = (c / (COLS - 1) - 0.5) * W;
      const y = (r / (ROWS - 1) - 0.5) * H;
      const z = Math.sin(c * 0.85 + r * 0.5) * 0.14;
      verts.push(new THREE.Vector3(x, y, z));
    }
  }
  const at = (c: number, r: number) => r * COLS + c;
  const keep = (i: number) => (side === -1 ? verts[i].x <= 0.02 : verts[i].x >= -0.02);

  verts.forEach((v, i) => {
    if (keep(i)) pts.push(v.x, v.y, v.z);
  });
  const push = (a: number, b: number) => {
    if (!keep(a) || !keep(b)) return;
    const A = verts[a];
    const B = verts[b];
    seg.push(A.x, A.y, A.z, B.x, B.y, B.z);
  };
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) push(at(c, r), at(c + 1, r));
      if (r < ROWS - 1) push(at(c, r), at(c, r + 1));
    }
  }

  const dotGeom = new THREE.BufferGeometry();
  dotGeom.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  const lineGeom = new THREE.BufferGeometry();
  lineGeom.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));

  const dots = new THREE.Points(
    dotGeom,
    new THREE.PointsMaterial({
      color: 0x7fe0dd,
      size: 0.045,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
    })
  );
  const lines = new THREE.LineSegments(
    lineGeom,
    new THREE.LineBasicMaterial({ color: 0x39a9a6, transparent: true, opacity: 0.52 })
  );

  const group = new THREE.Group();
  group.add(dots, lines);
  return { group, dots, lines };
}

// A system rendered as two lattice slabs with a visible gap between them.
// The gap closes as the page scrolls: the leak, made spatial.
export default function HeroScene() {
  const host = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.4, 7.6);
    camera.lookAt(0, 0, 0);

    const left = makeSlab(-1);
    const right = makeSlab(1);
    const root = new THREE.Group();
    root.add(left.group, right.group);
    root.rotation.z = 0.05;
    scene.add(root);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let gap = 0.44;
    const onScroll = () => {
      const span = Math.max(1, window.innerHeight * 0.85);
      const p = Math.min(1, Math.max(0, window.scrollY / span));
      gap = 0.44 * (1 - p) + 0.014;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let onScreen = true;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (onScreen = e.isIntersecting)),
      { threshold: 0.01 }
    );
    io.observe(el);

    let raf = 0;
    let t = 0;
    let rx = 0;
    let ry = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!onScreen) return;
      t += 0.005;
      rx += (pointer.y * 0.16 - rx) * 0.06;
      ry += (pointer.x * 0.3 - ry) * 0.06;
      root.rotation.x = rx;
      root.rotation.y = ry + Math.sin(t * 0.7) * 0.05;
      left.group.position.x = -gap - Math.sin(t * 0.9) * 0.006;
      right.group.position.x = gap + Math.sin(t * 0.9) * 0.006;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      [left, right].forEach((s) => {
        s.dots.geometry.dispose();
        s.lines.geometry.dispose();
        (s.dots.material as THREE.Material).dispose();
        (s.lines.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="hero-scene" ref={host} aria-hidden="true" />;
}
