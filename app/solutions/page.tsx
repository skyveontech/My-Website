// app/solutions/page.tsx
"use client";

import { useState } from "react";
import SmartEmailButton from "@/app/components/SmartEmailButton";

const CONTACT_EMAIL = "info@skyveon.ai";

const pillars = [
  {
    title: "Digital Product Engineering",
    intro: "Web and mobile experiences with robust, secure APIs.",
    details: [
      "Build: React/Next.js • Node/FastAPI • GraphQL/REST",
      "Operate: CI/CD, automated testing, performance budgets, accessibility",
      "Measure: Lead time, change failure rate, Core Web Vitals, CSAT/NPS",
    ],
  },
  {
    title: "Cloud & DevOps (SRE)",
    intro: "Infrastructure as code, CI/CD, observability, and reliability at scale.",
    details: [
      "Build: AWS/Azure/GCP foundations, Terraform, Kubernetes/ECS",
      "Operate: Observability, incident playbooks, blue/green & canary deploys",
      "Measure: Uptime, latency, MTTR, deploy frequency, infra cost per unit",
    ],
  },
  {
    title: "Data Engineering & Analytics",
    intro: "Clean pipelines, modeled warehouses/lakes, semantic layers, dashboards.",
    details: [
      "Build: Ingestion, dbt, Snowflake/BigQuery/Redshift, Delta/Iceberg lakehouse",
      "Operate: Lineage, quality checks, governance; dashboards & alerts",
      "Measure: Freshness SLA, test pass rate, coverage, time-to-dashboard",
    ],
  },
  {
    title: "Enterprise Platforms",
    intro: "Workday HCM/Finance and Salesforce clouds, integrated end-to-end.",
    details: [
      "Workday: EIB/Studio, tenant strategy, roles/security, reporting",
      "Salesforce: Sales/Service/Experience/CPQ/Marketing; Flows/Apex; integration",
      "Measure: Data sync accuracy, job success rate, adoption/utilization",
    ],
  },
  {
    title: "AI & Machine Learning",
    intro: "Automation, private LLM assistants, forecasting & anomaly detection.",
    details: [
      "Build: Document AI, private LLMs with citations, forecasting & anomaly detection",
      "Operate: Guardrails, evaluation, monitoring, access controls, cost limits",
      "Measure: Cycle time per task, assisted resolution rate, groundedness/accuracy",
    ],
  },
];

export default function SolutionsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex((curr) => (curr === idx ? null : idx));
  };

  const subject = (title: string) => `Inquiry — ${title}`;
  const body = (title: string) =>
    [
      "Hi Skyveon team,",
      "",
      `I’d like to discuss ${title}.`,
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

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        Solutions that <span className="brand-gradient-text">Deliver Outcomes</span>
      </h1>
      <p className="mt-4 text-lg text-gray-600 text-center max-w-2xl mx-auto">
        Outcome-linked delivery across products, platforms, cloud, data, and AI — measured against cycle time,
        reliability, accuracy, and unit cost.
      </p>

      <div className="mt-16 grid gap-6">
        {pillars.map((p, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={p.title} className="card p-6 transition">
              {/* Header row (button for a11y, toggles accordion) */}
              <button
                className="w-full flex items-center justify-between text-left"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={`panel-${idx}`}
              >
                <h2 className="text-xl font-semibold text-gray-900">{p.title}</h2>
                <span className="text-brand font-bold select-none" aria-hidden>
                  {isOpen ? "–" : "+"}
                </span>
              </button>

              <p className="mt-2 text-gray-600">{p.intro}</p>

              {/* Panel */}
              {isOpen && (
                <div id={`panel-${idx}`} className="mt-4">
                  <ul className="space-y-2 text-sm text-gray-700">
                    {p.details.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>

                  {/* CTA row — stop click bubbling so it doesn't re-toggle */}
                  <div
                    className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <SmartEmailButton
                      to={CONTACT_EMAIL}
                      label="Talk to us"
                      subject={subject(p.title)}
                      body={body(p.title)}
                      className="btn-primary rounded-full px-5 py-2 text-sm no-underline"
                    />
                    <span className="text-xs text-gray-600">
                      Or email us at{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                        {CONTACT_EMAIL}
                      </a>
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}