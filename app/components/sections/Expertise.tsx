"use client";

export default function Expertise() {
  const cards = [
    {
      title: "Cloud Foundations in 6–8 weeks",
      bullets: ["IaC + GitOps", "Golden paths", "Cost & security posture"],
    },
    {
      title: "Lakehouse + Analytics in 8–12 weeks",
      bullets: ["dbt & lineage", "Freshness SLAs", "Executive scorecards"],
    },
    {
      title: "Private AI Assistants in 4–6 weeks",
      bullets: ["Guardrails & evals", "Human-in-loop", "Monitoring & rollback"],
    },
  ];

  return (
    <section id="solutions" className="py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="card rounded-2xl border border-gray-200/70 bg-white p-6"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {c.title}
              </h3>

              <ul className="mt-4 space-y-2 text-gray-700">
                {c.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}