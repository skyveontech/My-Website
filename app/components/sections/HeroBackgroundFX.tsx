// app/components/sections/HeroBackgroundFX.tsx
"use client";
import { useEffect, useRef } from "react";

export default function HeroBackgroundFX() {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 50, y: 50 });   // where the mouse is (in %)
  const current = useRef({ x: 50, y: 50 });  // what the glow actually uses (smoothed)

  useEffect(() => {
    const el = ref.current!;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = matchMedia("(pointer: coarse)").matches;

    // start centered + low halo by default
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.style.setProperty("--halo", "0.22"); // controls glow strength (0–1)

    if (prefersReduced || isTouch) {
      // keep it static for users who don’t want motion / touch devices
      return;
    }

    const onMove = (e: MouseEvent) => {
      const ww = window.innerWidth;
      const wh = window.innerHeight;
      // clamp to safe margins so the glow never “snaps” at the edges
      const x = Math.min(98, Math.max(2, (e.clientX / ww) * 100));
      const y = Math.min(98, Math.max(5, (e.clientY / wh) * 100));
      target.current.x = x;
      target.current.y = y;
    };

    // smooth follow (lerp) — feels gentle, not jittery
    let raf = 0;
    const tick = () => {
      // 0.08 = easing; lower = slower/smoother
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;

      el.style.setProperty("--mx", `${current.current.x.toFixed(2)}%`);
      el.style.setProperty("--my", `${current.current.y.toFixed(2)}%`);

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // Full-page background, behind everything
    <div ref={ref} className="pointer-events-none fixed inset-0 -z-10 overflow-visible">
      {/* Order from deepest to closest */}
      <div className="fx-aurora" />
      <div className="fx-glow" />     {/* softened by CSS below */}
      <div className="fx-grid" />
      <div className="fx-corner-a" />
      <div className="fx-corner-b" />
    </div>
  );
}