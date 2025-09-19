// app/components/sections/Strengths.tsx
"use client";

import { useCallback, useEffect, useRef } from "react";

type CardSpec = {
  key: string;
  title: string;
  blurb: string;
  tags: string[];
  accentFrom: string; // e.g. from-orange-500/20
  accentTo: string;   // e.g. to-violet-500/20
  ring: string;       // e.g. ring-orange-400/30
  icon: JSX.Element;
};

const CARDS: CardSpec[] = [
  {
    key: "prod",
    title: "Digital Product Engineering",
    blurb:
      "Web/mobile experiences with robust, secure APIs. Design systems, performance budgets, DX you can feel.",
    tags: ["Next.js", "React Native", "Edge/SSR", "Web Vitals"],
    accentFrom: "from-orange-500/20",
    accentTo: "to-rose-500/20",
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
    accentFrom: "from-sky-500/20",
    accentTo: "to-emerald-500/20",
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
    accentFrom: "from-violet-500/20",
    accentTo: "to-indigo-500/20",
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
    accentFrom: "from-amber-500/20",
    accentTo: "to-fuchsia-500/20",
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
      "Private LLM assistants with privacy guardrails, forecasting & anomaly detection that ship.",
    tags: ["RAG", "LLM Eval", "Vector DB", "Guardrails"],
    accentFrom: "from-pink-500/20",
    accentTo: "to-purple-500/20",
    ring: "ring-pink-400/30",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6">
        <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function Strengths() {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-in reveal (stagger)
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("opacity-0", "translate-y-4");
            e.target.classList.add("opacity-100", "translate-y-0");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    items.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 80, 320)}ms`;
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  // Cursor-driven tilt + sheen
  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -6; // X tilt
    const ry = (px - 0.5) * 8;  // Y tilt
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${Math.round(px * 100)}%`);
    el.style.setProperty("--my", `${Math.round(py * 100)}%`);
  }, []);

  const handleLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="strengths-title"
      className="relative py-12 md:py-16"
    >
      {/* soft, cursor-independent background glow */}
      <div className="absolute inset-0 section-spotlight" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <h2
          id="strengths-title"
          className="text-center text-3xl md:text-4xl font-extrabold tracking-tight"
        >
          Where we are <span className="brand-gradient-text">strong</span>
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <article
              key={c.key}
              data-reveal
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className={[
                // entry animation
                "opacity-0 translate-y-4 transition-all duration-500 will-change-transform",
                // solid surface, subtle shadow
                "relative overflow-hidden rounded-2xl border bg-white p-5",
                "border-gray-200 shadow-sm hover:shadow-lg",
                // tasteful 3D & sheen (from globals.css)
                "tilt-3d tilt-idle card-neon",
              ].join(" ")}
            >
              {/* subtle accent wash */}
              <div
                className={[
                  "pointer-events-none absolute -inset-24 opacity-20 blur-xl",
                  "bg-gradient-to-br",
                  c.accentFrom,
                  c.accentTo,
                ].join(" ")}
                aria-hidden
              />
              {/* matching ring */}
              <div className={`pointer-events-none absolute inset-0 rounded-2xl ring-1 ${c.ring}`} aria-hidden />

              {/* header */}
              <div className="relative z-10 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-sm">
                  <span className="text-gray-800">{c.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{c.title}</h3>
              </div>

              {/* body */}
              <p className="relative z-10 mt-3 text-sm leading-relaxed text-gray-600">
                {c.blurb}
              </p>

              {/* tags */}
              <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="pill bg-white border-gray-200 text-gray-700">
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="relative z-10 mt-5">
                <a
                  href={`/solutions#${c.key}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold brand-gradient-text"
                >
                  Explore <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}