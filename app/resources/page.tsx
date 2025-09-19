// app/resources/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import SmartEmailButton from "@/app/components/SmartEmailButton";

/* ------------------------------- Data -------------------------------- */

type Kind = "BRIEF" | "CHECKLIST" | "RUNBOOK" | "TALK";
type Tag = "Cloud" | "Data" | "Platforms" | "Workday/Salesforce" | "Pragmatic AI" | "All";

type Resource = {
  id: string;
  kind: Kind;
  track: "CLOUD" | "DATA" | "PLATFORMS" | "WORKDAY/SALESFORCE" | "AI";
  title: string;
  summary: string;
  readtime?: string;
  tags: Exclude<Tag, "All">[];
  body: {
    hero: string;
    sections: { heading: string; points: string[] }[];
    takeaway: string[];
  };
};

const CONTACT_EMAIL = "info@skyveon.ai";

const LIB: Resource[] = [
  {
    id: "slos-that-matter",
    kind: "BRIEF",
    track: "PLATFORMS",
    title: "SLOs that matter: picking the right reliability signals",
    summary:
      "A practical primer on SLOs/SLA vs error budgets with examples that influence real product decisions.",
    readtime: "8 min read",
    tags: ["Platforms"],
    body: {
      hero:
        "Most teams measure uptime but ship the wrong user experience. This brief shows how to choose just three SLOs that predict customer trust.",
      sections: [
        {
          heading: "Pick signals users actually feel",
          points: [
            "Replace 'overall uptime' with task-level success (e.g., 'checkout succeeds in < 5s').",
            "For internal platforms, track “time-to-merge” and “build success rate” as first-class SLOs.",
            "Define tight, public error budgets for top 3 journeys only.",
          ],
        },
        {
          heading: "Run SLOs as contracts, not dashboards",
          points: [
            "Promotion gates read error-budget health; releases pause when budgets are burned.",
            "Every budget burn issues a blameless retro with a single engineering fix item.",
            "Business can ‘spend’ budget on peak season experiments—explicitly.",
          ],
        },
      ],
      takeaway: [
        "Three SLOs per product area beats twenty noisy charts.",
        "Wire SLOs into deploy gates to change behavior, not just reports.",
      ],
    },
  },
  {
    id: "cloud-landing-checklist",
    kind: "CHECKLIST",
    track: "CLOUD",
    title: "Cloud landing zone readiness checklist",
    summary:
      "The 20 checks we require before turning on production in multi-account clouds (org, network, identity, cost).",
    tags: ["Cloud"],
    body: {
      hero:
        "Before day-1 traffic, we verify that identity, network, guardrails, and cost controls can fail safely.",
      sections: [
        {
          heading: "Identity & Access",
          points: [
            "SSO with enforced MFA; human vs service identities split.",
            "Break-glass procedure with time-boxed, audited elevation.",
            "Least-privilege access via role assumption; no long-lived keys.",
          ],
        },
        {
          heading: "Network & Guardrails",
          points: [
            "Egress filtering and private service endpoints for data stores.",
            "Organization SCPs block dangerous APIs (e.g., *:PutBucketPublicAccessBlock disabled).",
            "Baseline detective controls: config rules, drift detection, alert routes.",
          ],
        },
        {
          heading: "Cost & Reliability",
          points: [
            "Budgets with alerts by account; curator tags required.",
            "Health probes + multi-AZ for all stateful services.",
            "Runbook for region outage; backups tested via restore.",
          ],
        },
      ],
      takeaway: [
        "Readiness is a checklist you can pass or fail—not a slide.",
        "Ship with enough friction to avoid irreversible mistakes.",
      ],
    },
  },
  {
    id: "dbt-data-contracts",
    kind: "BRIEF",
    track: "DATA",
    title: "Data contracts with dbt: keeping SLAs honest",
    summary:
      "How we use dbt + contracts + tests to guarantee freshness SLAs and prevent silent schema drift.",
    tags: ["Data"],
    body: {
      hero:
        "Data quality fails in silence. We turn models into contracts that break loudly before users do.",
      sections: [
        {
          heading: "Contracts as API for analytics",
          points: [
            "Model columns are typed, documented, and versioned; breaking changes require approvals.",
            "Producers own freshness SLA and validation; consumers depend on semantic names, not tables.",
          ],
        },
        {
          heading: "Detect before dashboards lie",
          points: [
            "Great-Expectations/dbt-tests for null %, ranges, referential integrity.",
            "Lineage graph pins which dashboards to mark as 'degraded'.",
          ],
        },
      ],
      takeaway: [
        "Treat models as products; SLAs are promises you can test.",
        "Dashboards should never silently show wrong numbers.",
      ],
    },
  },
  {
    id: "bluegreen-runbook",
    kind: "RUNBOOK",
    track: "PLATFORMS",
    title: "Incident playbook: blue/green rollbacks in 5 minutes",
    summary:
      "Step-by-step runbook for safe rollback with post-deploy smoke tests and traffic drains.",
    tags: ["Platforms"],
    body: {
      hero:
        "When a release hurts, you have minutes. This runbook ensures that minutes are enough.",
      sections: [
        {
          heading: "Immediate actions",
          points: [
            "Flip traffic 100% to last-known-good (green) using the prepared switch.",
            "Freeze deployments; set incident channel + roles (IC, comms, scribe).",
            "Capture timeline automatically from deploy system.",
          ],
        },
        {
          heading: "After stabilization",
          points: [
            "Diff configs + feature flags; snapshot metrics for regression tests.",
            "Create a repro in staging; write *one* guard to block recurrence.",
          ],
        },
      ],
      takeaway: ["Rollback is a muscle—rehearse monthly.", "Every incident buys one guardrail."],
    },
  },
  {
    id: "private-llm-evals",
    kind: "TALK",
    track: "AI",
    title: "Private LLM evals: measuring groundedness",
    summary:
      "Short talk + demo on setting up an eval harness that catches hallucinations with citations.",
    tags: ["Pragmatic AI"],
    body: {
      hero:
        "We ship assistants that cite their sources. Evals measure groundedness before any rollout.",
      sections: [
        {
          heading: "Harness in three artifacts",
          points: [
            "Eval set with gold answers + citations.",
            "Metrics: exact match, semantic similarity, and ‘supported by source’.",
            "Budget & latency constraints to avoid surprise bills.",
          ],
        },
        {
          heading: "Guardrails in production",
          points: [
            "Refuse unsupported answers with graceful fallbacks.",
            "Rollbacks by model version and prompt hash.",
          ],
        },
      ],
      takeaway: ["Accuracy is a gate, not a hope.", "Every answer should be auditable."],
    },
  },
  {
    id: "workday-to-warehouse",
    kind: "BRIEF",
    track: "WORKDAY/SALESFORCE",
    title: "Workday to warehouse: reconciliation patterns",
    summary:
      "Deterministic sync and reconciliation patterns that keep HCM/Finance aligned with analytics.",
    tags: ["Workday/Salesforce"],
    body: {
      hero:
        "Finance closes depend on HR truth. Keep systems consistent with deterministic merges and auditable diffs.",
      sections: [
        {
          heading: "Deterministic merge keys",
          points: [
            "Use business IDs over GUIDs; freeze mapping logic in code.",
            "Surface conflicts as first-class events, not dead letters.",
          ],
        },
        {
          heading: "Operate as a product",
          points: [
            "Owner dashboard for mismatch rate, age of unresolved diffs.",
            "PII policies enforced at field-level per consumer.",
          ],
        },
      ],
      takeaway: [
        "Treat reconciliation as a product with SLAs.",
        "If it’s not explainable, it’s not ready for finance.",
      ],
    },
  },
];

/* ------------------------------- UI helpers -------------------------- */

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(" ");

function KindBadge({ kind }: { kind: Kind }) {
  const color =
    kind === "RUNBOOK"
      ? "bg-orange-50 text-orange-700 border-orange-200"
      : kind === "CHECKLIST"
      ? "bg-violet-50 text-violet-700 border-violet-200"
      : kind === "TALK"
      ? "bg-teal-50 text-teal-700 border-teal-200"
      : "bg-blue-50 text-blue-700 border-blue-200";
  return <span className={cx("pill border", color)}>{kind.toLowerCase()}</span>;
}

/* ------------------------------- Modal ------------------------------- */

function ResourceModal({
  open,
  onClose,
  res,
}: {
  open: boolean;
  onClose: () => void;
  res: Resource | null;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || !res) return null;

  // Prefill
  const subject = `Skyveon Resources inquiry — ${res.title}`;
  const body = [
    "Hi Skyveon team,",
    "",
    `I’m reaching out about: ${res.title}.`,
    "",
    "Context / questions:",
    "• ",
    "",
    "Company / role:",
    "• ",
    "",
    "Thanks,",
    "",
  ].join("\n");

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        ref={ref}
        className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
      >
        <div className="brand-gradient px-6 py-4 text-white">
          <div className="text-xs font-semibold uppercase tracking-wider opacity-90">
            {res.kind.toLowerCase()} • {res.tags.join(" / ")}
          </div>
          <h2 className="mt-1 text-xl md:text-2xl font-bold">{res.title}</h2>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-gray-700">{res.body.hero}</p>

          {res.body.sections.map((s) => (
            <section key={s.heading}>
              <h3 className="text-sm font-semibold brand-gradient-text">{s.heading}</h3>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-gray-700">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}

          <section>
            <h3 className="text-sm font-semibold brand-gradient-text">Key takeaways</h3>
            <ul className="mt-2 list-disc pl-5 space-y-1 text-gray-800">
              {res.body.takeaway.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 border-t border-gray-100 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50"
          >
            Close
          </button>

          {/* ✅ Smart email button with fallbacks */}
          <div className="flex flex-col items-start sm:items-end gap-1">
            <SmartEmailButton
              to={CONTACT_EMAIL}
              label="Talk to us"
              subject={subject}
              body={body}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
            />
            <span className="text-[11px] text-gray-600">
              Or email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                {CONTACT_EMAIL}
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Page --------------------------------- */

export default function ResourcesPage() {
  const [filter, setFilter] = useState<Tag>("All");
  const [active, setActive] = useState<Resource | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return LIB;
    return LIB.filter((r) => r.tags.includes(filter));
  }, [filter]);

  const tags: Tag[] = ["All", "Cloud", "Data", "Platforms", "Workday/Salesforce", "Pragmatic AI"];

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        <span className="brand-gradient-text">Resources</span>
      </h1>
      <p className="mt-4 text-lg text-gray-600 text-center max-w-3xl mx-auto">
        Briefs, checklists, runbooks, and talks—curated from our delivery playbooks.
      </p>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {tags.map((t) => {
          const on = filter === t;
          return (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cx(
                "pill transition",
                on ? "border-brand text-brand" : "hover:border-gray-300 hover:bg-white"
              )}
              aria-pressed={on}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((r) => (
          <article
            key={r.id}
            className="card p-5 hover:shadow-md transition relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-1 brand-gradient" />
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
              <span className="uppercase tracking-wider">{r.kind.toLowerCase()}</span>
              <span className="opacity-60">•</span>
              <span className="uppercase tracking-wider">
                {r.track.toLowerCase().replace("/", " / ")}
              </span>
              {r.readtime && (
                <>
                  <span className="opacity-60">•</span>
                  <span>{r.readtime}</span>
                </>
              )}
            </div>

            <h3 className="mt-1 text-lg md:text-xl font-semibold text-gray-900">{r.title}</h3>
            <p className="mt-2 text-gray-600">{r.summary}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              <KindBadge kind={r.kind} />
              {r.tags.map((t) => (
                <span key={t} className="pill">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={() => setActive(r)}
                className="rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
                aria-haspopup="dialog"
              >
                View →
              </button>
              <span className="text-xs text-gray-500">Open to read details</span>
            </div>
          </article>
        ))}
      </div>

      {/* Modal */}
      <ResourceModal open={!!active} onClose={() => setActive(null)} res={active} />
    </div>
  );
}