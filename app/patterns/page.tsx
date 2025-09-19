// app/patterns/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import SmartEmailButton from "@/app/components/SmartEmailButton";

/* ======================= Types & Data ======================= */
type Pattern = {
  id: string;
  group: "Cloud foundations" | "Data & analytics" | "Platforms & product" | "Pragmatic AI";
  title: string;
  blurb: string;
  bullets: string[];
  brief: {
    situation: string;
    whatWeBuild: string[];
    success: string[];
    next: string[];
    tags: string[];
    diagramHint?: string;
  };
};

const CONTACT_EMAIL = "info@skyveon.ai";

const PATTERNS: Pattern[] = [
  {
    id: "zero-trust-remote",
    group: "Cloud foundations",
    title: "Zero-Trust Remote Access",
    blurb:
      "Identity-aware access to internal apps and services—no legacy VPN, no flat network risk.",
    bullets: ["IdP + device posture", "mTLS / IAP", "Just-in-time access"],
    brief: {
      situation:
        "VPN sprawl and shared credentials increase lateral-movement risk. Teams need user/device-bound access with auditability.",
      whatWeBuild: [
        "IdP-backed access proxy (per-service) with device posture checks",
        "Short-lived certs/keys and just-in-time elevation",
        "Per-resource policies as code (OPA) with CI enforcement",
      ],
      success: [
        "Lateral-movement paths reduced to zero trusted hops",
        "Access time ↓ while auditability ↑ (every grant logged)",
        "Zero standing admin tokens; blast radius minimized",
      ],
      next: [
        "Privileged session recording",
        "Service-to-service identities with SPIFFE/SPIRE",
        "Secrets rotation & break-glass workflows",
      ],
      tags: ["#Cloud", "#Security", "#ZeroTrust"],
      diagramHint: "IdP → Access Proxy → Services; device posture gates each hop",
    },
  },
  {
    id: "fraud-detection-streaming",
    group: "Data & analytics",
    title: "Event-Driven Fraud Detection",
    blurb:
      "Streaming features + rules + ML for real-time fraud checks—inline with your transaction path.",
    bullets: ["CDC/streams", "Feature store", "Rule/ML ensemble"],
    brief: {
      situation:
        "Fraud evolves quickly. Batch-only checks miss live attacks and frustrate good customers.",
      whatWeBuild: [
        "CDC/event streams from payment gateway and identity providers",
        "Feature store with sliding-window aggregations (low latency)",
        "Rules + ML ensemble with action adapters (block/challenge/allow)",
      ],
      success: [
        "Fraud loss ↓ with stable false-positive rate",
        "Median decision latency < 120ms",
        "Drill-downs tie each decision to features, rules, and model version",
      ],
      next: [
        "Shadow mode for new models with eval dashboards",
        "Graph features for collusion rings",
        "Auto-tuning of thresholds by segment/seasonality",
      ],
      tags: ["#Data", "#Streaming", "#ML"],
      diagramHint: "Gateway → Stream → Feature Store → Rules/ML → Decision API",
    },
  },
  {
    id: "workday-salesforce-sync",
    group: "Platforms & product",
    title: "Workday ↔ Salesforce Sync",
    blurb:
      "Deterministic HR→CRM sync with reconciliation, privacy, and near real-time updates.",
    bullets: ["Id maps", "PII policies", "Replay + repair"],
    brief: {
      situation:
        "Sales ops need clean, timely HR data (roles, territories) without manual exports or privacy drift.",
      whatWeBuild: [
        "Id maps and deterministic merge rules (Workday ↔ Salesforce)",
        "PII classification and field-level policies per consumer",
        "Replay/repair workflows with audit and operator guardrails",
      ],
      success: [
        "Sync lag < 5 minutes for critical fields",
        "Mismatch rate ↓ with deterministic reconciliation",
        "Audit reports for each change set, including data lineage",
      ],
      next: [
        "Self-service diff viewer for business owners",
        "SCIM provisioning to downstream apps",
        "Data contracts to block schema drift",
      ],
      tags: ["#Workday", "#Salesforce", "#Integration"],
      diagramHint: "Workday ↔ Integration Layer ↔ Salesforce; maps/policies at center",
    },
  },
  {
    id: "call-center-summarizer",
    group: "Pragmatic AI",
    title: "Call Center Summarizer (with citations)",
    blurb:
      "LLM assistant that summarizes calls, links to transcript snippets, and files structured notes.",
    bullets: ["RAG + transcripts", "Eval harness", "Rollback per model"],
    brief: {
      situation:
        "Agents spend minutes after each call summarizing. Leaders want faster wrap-up without hallucinations.",
      whatWeBuild: [
        "Transcription + retrieval with chunk citations",
        "Prompting templates by case type with redaction",
        "Eval harness tracking groundedness/accuracy before rollout",
      ],
      success: [
        "Wrap-up time ↓ 40–60%",
        "Groundedness errors below tolerance (pre-approved rubric)",
        "Consistent summaries filed to CRM with links to audio",
      ],
      next: [
        "Action suggestions (refund, follow-up) via tool use",
        "Queue triage with priority suggestions",
        "Agent-assist live highlights for long calls",
      ],
      tags: ["#AI", "#RAG", "#CX"],
      diagramHint: "Audio → Transcript → RAG → Summary + Citations → CRM",
    },
  },
  {
    id: "blue-green-rollouts",
    group: "Platforms & product",
    title: "Zero-Downtime Releases (Blue/Green + Canary)",
    blurb:
      "Automated smoke tests, traffic shifting, and rollback paths that keep releases calm.",
    bullets: ["Feature flags", "SLO-gated", "Rollback in <5min"],
    brief: {
      situation:
        "Releases cause late nights. Teams need safe gates, gradual exposure, and quick exit ramps.",
      whatWeBuild: [
        "Blue/green infra with traffic shifting and health probes",
        "SLO-based promotion checks and automatic rollback",
        "Feature flags for progressive exposure and kill-switches",
      ],
      success: [
        "Change failure rate ↓; deploy frequency ↑",
        "Median rollback time < 5 minutes",
        "No customer-visible downtime for top flows",
      ],
      next: [
        "Per-feature error budgets",
        "Experiment scorecards wired to business KPIs",
        "Cross-region failover rehearsals",
      ],
      tags: ["#SRE", "#Deploy", "#SLO"],
      diagramHint: "Blue ↔ Green with traffic split, probes, and auto-rollback",
    },
  },
];

/* ======================= Helpers ======================= */
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function AccentBlob({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--brand)" />
          <stop offset="100%" stopColor="var(--brand-secondary)" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="90" fill="url(#g)" opacity="0.18" />
    </svg>
  );
}

/* ======================= Email helpers ======================= */
const emailSubject = (title: string) => `Pattern Brief — ${title}`;
const emailBody = (title: string) =>
  [
    "Hi Skyveon team,",
    "",
    `I’d like to discuss the pattern: ${title}.`,
    "",
    "Context / goals:",
    "• ",
    "",
    "Timeline & constraints:",
    "• ",
    "",
    "Thanks,",
    "",
  ].join("\n");

/* ======================= Centered Modal (single CTA) ======================= */
function PatternBriefModal({
  open,
  onClose,
  pattern,
}: {
  open: boolean;
  onClose: () => void;
  pattern: Pattern | null;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  // lock scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !pattern) return null;

  return (
    <div
      id="pattern-brief-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-title"
      className="fixed inset-0 z-[60] flex items-center justify-center px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Panel */}
      <div
        ref={panelRef}
        className="
          relative z-10 w-full max-w-5xl overflow-hidden
          rounded-2xl border border-gray-200 bg-white shadow-2xl
        "
      >
        {/* Gradient header */}
        <div className="brand-gradient px-6 py-4 text-white">
          <div className="text-xs font-semibold uppercase tracking-wide opacity-90">
            Pattern Brief • {pattern.group}
          </div>
          <h2 id="brief-title" className="mt-1 text-xl md:text-2xl font-bold">
            {pattern.title}
          </h2>
        </div>

        {/* Body: two columns on desktop */}
        <div className="grid gap-6 p-6 md:grid-cols-5">
          {/* Text */}
          <div className="md:col-span-3 space-y-6">
            <section>
              <h3 className="text-sm font-semibold brand-gradient-text">Situation</h3>
              <p className="mt-2 text-gray-700">{pattern.brief.situation}</p>
            </section>

            <section>
              <h3 className="text-sm font-semibold brand-gradient-text">What we build</h3>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-gray-700">
                {pattern.brief.whatWeBuild.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-semibold brand-gradient-text">How success is measured</h3>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-gray-700">
                {pattern.brief.success.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-semibold brand-gradient-text">What’s next</h3>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-gray-700">
                {pattern.brief.next.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </section>

            <div className="flex flex-wrap gap-2">
              {pattern.brief.tags.map((t) => (
                <span key={t} className="pill">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="md:col-span-2 relative">
            <div className="absolute -top-6 -right-6 w-40 h-40">
              <AccentBlob className="w-full h-full" />
            </div>

            <div className="relative rounded-xl border border-gray-200 p-4 bg-white/70 backdrop-blur-sm">
              <h4 className="text-xs font-semibold text-gray-600">Architecture Sketch</h4>
              <div className="mt-3 grid gap-2 text-xs text-gray-700">
                <div className="rounded-lg border border-gray-200 p-2">
                  <span className="font-semibold">Flow:</span>{" "}
                  {pattern.brief.diagramHint ?? "See sections for flow hints"}
                </div>
                <div className="rounded-lg border border-gray-200 p-2">
                  <span className="font-semibold">Controls:</span> Policies, observability, rollback
                </div>
                <div className="rounded-lg border border-gray-200 p-2">
                  <span className="font-semibold">SLAs:</span> Align success metrics before rollout
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer — single CTA (uses SmartEmailButton) */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
          >
            Close
          </button>
          <SmartEmailButton
            to={CONTACT_EMAIL}
            label="Contact us"
            subject={emailSubject(pattern.title)}
            body={emailBody(pattern.title)}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
          />
        </div>
      </div>
    </div>
  );
}

/* ======================= Page ======================= */
export default function PatternsPage() {
  const [openGroup, setOpenGroup] = useState<string | null>("Cloud foundations");
  const [active, setActive] = useState<Pattern | null>(null);

  const groups = useMemo(() => {
    const map = new Map<string, Pattern[]>();
    PATTERNS.forEach((p) => {
      const arr = map.get(p.group) ?? [];
      arr.push(p);
      map.set(p.group, arr);
    });
    return Array.from(map.entries());
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      {/* Hero */}
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        Solution <span className="brand-gradient-text">Patterns</span>
      </h1>
      <p className="mt-4 text-lg text-gray-600 text-center max-w-3xl mx-auto">
        Reference designs and playbooks we use to deliver fast—without compromising reliability, security, or cost.
      </p>

      {/* Groups */}
      <div className="mt-12 space-y-6">
        {groups.map(([heading, items], gi) => {
          const expanded = openGroup === heading;
          return (
            <section
              key={heading}
              className="card overflow-hidden"
              role="region"
              aria-labelledby={`grp-${gi}`}
            >
              <button
                id={`grp-${gi}`}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpenGroup(expanded ? null : heading)}
                aria-expanded={expanded}
              >
                <h2 className="text-lg md:text-xl font-semibold">{heading}</h2>
                <span className={cx("text-brand font-bold transition", expanded && "rotate-45")}>
                  +
                </span>
              </button>

              {expanded && (
                <div className="grid gap-6 border-t border-gray-100 px-6 py-6 md:grid-cols-2">
                  {items.map((p) => {
                    return (
                      <article
                        key={p.id}
                        className="
                          relative overflow-hidden rounded-2xl border border-gray-200 bg-white
                          p-5 transition
                          hover:shadow-2xl hover:scale-[1.02]
                        "
                      >
                        {/* accent line */}
                        <div className="absolute inset-x-0 top-0 h-1 brand-gradient" />

                        <div className="relative">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-base md:text-lg font-semibold text-gray-900">
                                {p.title}
                              </h3>
                              <p className="mt-2 text-gray-600">{p.blurb}</p>
                            </div>
                            <div className="w-14 h-14">
                              <AccentBlob className="w-full h-full" />
                            </div>
                          </div>

                          <ul className="mt-3 space-y-1 text-sm text-gray-700">
                            {p.bullets.map((b) => (
                              <li key={b}>• {b}</li>
                            ))}
                          </ul>

                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => setActive(p)}
                                className="rounded-xl bg-brand px-3 py-2 text-xs font-semibold text-white hover:bg-brand-secondary"
                                aria-haspopup="dialog"
                                aria-controls="pattern-brief-overlay"
                              >
                                Read Pattern Brief →
                              </button>

                              {/* Contact button → SmartEmailButton */}
                              <SmartEmailButton
                                to={CONTACT_EMAIL}
                                label="Contact"
                                subject={emailSubject(p.title)}
                                body={emailBody(p.title)}
                                className="rounded-xl border border-brand/30 px-3 py-2 text-xs font-semibold text-brand hover:bg-brand/5"
                              />
                            </div>

                            <div className="hidden md:block text-xs text-gray-500">{p.group}</div>
                          </div>

                          {/* Backup visible email (tiny text) */}
                          <div className="mt-2 text-[11px] text-gray-500">
                            Or email us at{" "}
                            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                              {CONTACT_EMAIL}
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Modal */}
      <PatternBriefModal open={!!active} onClose={() => setActive(null)} pattern={active} />
    </div>
  );
}