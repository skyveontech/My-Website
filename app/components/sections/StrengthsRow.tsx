// app/components/sections/StrengthsRow.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

type CardSpec = {
  key: string;
  title: string;
  blurb: string;
  tags: string[];
  accentFrom: string;  // tailwind: from-*
  accentTo: string;    // tailwind: to-*
  ring: string;        // tailwind ring color
  icon: JSX.Element;
};

const CARDS: CardSpec[] = [
  {
    key: "prod",
    title: "Digital Product Engineering",
    blurb:
      "Web/mobile experiences with robust APIs. Design systems, performance budgets, DX you can feel.",
    tags: ["Next.js", "React Native", "Edge/SSR", "Web Vitals"],
    accentFrom: "from-orange-500/25",
    accentTo: "to-rose-500/25",
    ring: "ring-orange-400/30",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "sre",
    title: "Cloud & DevOps (SRE)",
    blurb:
      "IaC, CI/CD, policy-as-code, observability, reliability at scale. Golden paths you can reuse.",
    tags: ["Terraform", "EKS/GKE", "ArgoCD", "OpenTelemetry"],
    accentFrom: "from-sky-500/25",
    accentTo: "to-emerald-500/25",
    ring: "ring-sky-400/30",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "data",
    title: "Data Engineering & Analytics",
    blurb:
      "Pipelines, lakehouse models, semantic layers, and exec dashboards. Measurable freshness.",
    tags: ["dbt", "Spark", "Delta/Lake", "Superset"],
    accentFrom: "from-violet-500/25",
    accentTo: "to-indigo-500/25",
    ring: "ring-violet-400/30",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <path d="M4 18V6a2 2 0 0 1 2-2h12" stroke="currentColor" strokeWidth="2" fill="none" />
        <rect x="8" y="8" width="3" height="10" rx="1" />
        <rect x="13" y="11" width="3" height="7" rx="1" />
        <rect x="18" y="9" width="3" height="9" rx="1" />
      </svg>
    ),
  },
  {
    key: "platforms",
    title: "Enterprise Platforms",
    blurb:
      "Workday HCM/Finance & Salesforce clouds, integrated end-to-end with guardrails.",
    tags: ["Workday", "Salesforce", "Mulesoft", "Security"],
    accentFrom: "from-amber-500/25",
    accentTo: "to-fuchsia-500/25",
    ring: "ring-amber-400/30",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <path d="M6 18V6h12v12H6Z" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M6 10h12" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    key: "ai",
    title: "AI & Machine Learning",
    blurb:
      "Private LLM assistants with guardrails, forecasting & anomaly detection that ship.",
    tags: ["RAG", "LLM Eval", "Vector DB", "Guardrails"],
    accentFrom: "from-pink-500/25",
    accentTo: "to-purple-500/25",
    ring: "ring-pink-400/30",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export default function StrengthsRow() {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);

  // autoplay (pause on hover / respect reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hovering || prefersReduced) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % CARDS.length), 3600);
    return () => clearInterval(t);
  }, [hovering]);

  // positions for a smooth, centered row (no “wings”; no big patch)
  const slots = useMemo(() => {
    const gap = 280; // horizontal spacing
    return CARDS.map((_, i) => {
      const raw = i - index;
      const wrap =
        ((raw + CARDS.length + Math.floor(CARDS.length / 2)) % CARDS.length) -
        Math.floor(CARDS.length / 2);
      const d = clamp(wrap, -2, 2);

      const x = d * gap;
      const scale = d === 0 ? 1 : d === -1 || d === 1 ? 0.97 : 0.94;
      const opacity = d === 0 ? 1 : d === -1 || d === 1 ? 0.92 : 0.8;
      const rotateY = d * -6; // subtle rotation only (gives “rotation effect” without tilt chaos)
      return { x, scale, opacity, rotateY, z: 10 - Math.abs(d) };
    });
  }, [index]);

  return (
    <section
      aria-labelledby="strengths-row-title"
      className="relative py-12 md:py-16"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2
          id="strengths-row-title"
          className="text-center text-3xl md:text-4xl font-extrabold tracking-tight"
        >
          Where we are <span className="brand-gradient-text">strong</span>
        </h2>

        {/* Stage – no backdrop/patch; just the homepage background */}
        <div className="relative mt-8">
          <div className="relative h-[270px] md:h-[290px] overflow-visible">
            <div className="absolute left-1/2 top-1/2 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2">
              {CARDS.map((c, i) => {
                const s = slots[i];
                const active = i === index;

                return (
                  <article
                    key={c.key}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${CARDS.length}`}
                    className={[
                      "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
                      "w-[92%] md:w-[720px] rounded-2xl border bg-white", // solid cards (unique + legible)
                      "ring-1",
                      c.ring,
                      "shadow-[0_18px_45px_-22px_rgba(0,0,0,0.25)]",
                      "transition-transform transition-opacity duration-600 ease-[cubic-bezier(.22,.61,.36,1)]",
                    ].join(" ")}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${s.x}px) rotateY(${s.rotateY}deg) scale(${s.scale})`,
                      zIndex: s.z,
                      opacity: s.opacity,
                      transformStyle: "preserve-3d",
                    }}
                    onClick={() => setIndex(i)}
                  >
                    {/* per-card accent (very soft, keeps uniqueness) */}
                    <div
                      className={[
                        "pointer-events-none absolute -inset-24 blur-xl opacity-20",
                        "bg-gradient-to-br",
                        c.accentFrom,
                        c.accentTo,
                      ].join(" ")}
                      aria-hidden="true"
                    />

                    {/* content with fixed title line-height box for equal heights */}
                    <div className="relative z-10 p-5 md:p-6">
                      {/* Title row – fixed block height so all cards align */}
                      <div className="flex items-center gap-3">
                        <div className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-sm">
                          <span className="text-gray-800">{c.icon}</span>
                        </div>
                        <h3
                          className="text-lg md:text-xl font-semibold text-gray-900 leading-tight"
                          style={{ minHeight: "28px" }} // equal height across cards
                        >
                          {c.title}
                        </h3>
                      </div>

                      {/* Body – fixed min-height so the card height doesn’t jump */}
                      <p
                        className="mt-3 text-sm md:text-[15px] leading-relaxed text-gray-700"
                        style={{ minHeight: "44px" }}
                      >
                        {c.blurb}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {c.tags.map((t) => (
                          <span key={t} className="pill bg-white border-gray-200 text-gray-700">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5">
                        <a
                          href={`/solutions#${c.key}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold brand-gradient-text"
                        >
                          Explore <span aria-hidden>→</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-white/90 active:scale-[.98]"
              onClick={() => setIndex((i) => (i - 1 + CARDS.length) % CARDS.length)}
              aria-label="Previous"
            >
              ←
            </button>

            <div className="flex items-center gap-2">
              {CARDS.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={[
                    "h-2.5 rounded-full transition-all",
                    i === index
                      ? "w-6 bg-gradient-to-r from-brand to-brand-secondary"
                      : "w-2.5 bg-gray-300/85 hover:bg-gray-400/90",
                  ].join(" ")}
                />
              ))}
            </div>

            <button
              className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-white/90 active:scale-[.98]"
              onClick={() => setIndex((i) => (i + 1) % CARDS.length)}
              aria-label="Next"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}