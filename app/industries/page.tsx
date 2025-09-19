"use client";

const industries = [
  {
    title: "Financial Services",
    intro: "Zero-trust by default, auditable changes, and cost-aware scale.",
    points: ["PCI/DSS & SOX readiness", "Golden paths for CI/CD", "Data lineage & controls"],
  },
  {
    title: "Healthcare & Life Sciences",
    intro: "HIPAA/GDPR baked in: PHI isolation, access controls, repeatable pipelines.",
    points: ["De-identification & retention", "Clinical data models", "Audit & rollback playbooks"],
  },
  {
    title: "Retail & eCommerce",
    intro: "Personalization, inventory signals, and reliable peak-season scale.",
    points: ["Event streams & CDC", "Realtime analytics", "A/B and guardrailed rollouts"],
  },
  {
    title: "Manufacturing",
    intro: "Secure telemetry from plant to cloud, anomaly detection, and closed-loop actions.",
    points: ["Edge → lakehouse", "Predictive maintenance", "Digital twin patterns"],
  },
  {
    title: "Public Sector",
    intro: "Compliance-first delivery with mission SLAs.",
    points: ["FedRAMP-aligned paths", "Data governance", "Reliability runbooks"],
  },
  {
    title: "Media & Technology",
    intro: "Multi-tenant platforms, developer experience at scale, AI assistants with rollback.",
    points: ["Platform engineering", "Observability at scale", "Private AI assistants"],
  },
];

export default function IndustriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      {/* Hero */}
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        Industries we <span className="brand-gradient-text">serve</span>
      </h1>
      <p className="mt-4 text-lg text-gray-600 text-center max-w-2xl mx-auto">
        We design, build, and operate cross-stack systems with compliance,
        reliability, and measurable outcomes — tailored to each industry’s guardrails and goals.
      </p>

      {/* Grid of Industries */}
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => (
          <div key={ind.title} className="card p-6 hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-gray-900">{ind.title}</h2>
            <p className="mt-2 text-gray-600">{ind.intro}</p>
            <ul className="mt-4 space-y-1 text-sm text-gray-700">
              {ind.points.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}