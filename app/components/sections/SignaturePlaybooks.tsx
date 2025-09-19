"use client";

export default function SignaturePlaybooks() {
  const playbooks = [
    { title: "Cloud Foundations", href: "#", desc: "Regulated-ready landing zones, CI/CD, and zero-trust guardrails." },
    { title: "Lakehouse + Analytics", href: "#", desc: "Semantic layers, lineage, freshness SLAs, and exec dashboards." },
    { title: "Private AI Assistants", href: "#", desc: "Privacy-first copilots with guardrails, evals, and safe rollback." },
    { title: "Cross-Stack Integration", href: "#", desc: "End-to-end orchestration across cloud, data, AI, and platforms." },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
        Signature <span className="brand-gradient-text">Playbooks</span>
      </h2>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Codified expertise from hundreds of enterprise launches, packaged as
        playbooks your teams can adopt on day one — with Skyveon’s rigor built in.
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {playbooks.map((p) => (
          <a
            key={p.title}
            href={p.href}
            className="card group p-6 flex flex-col hover:shadow-lg hover:-translate-y-1 transition-transform"
          >
            <h3 className="text-lg font-semibold mb-2 group-hover:text-brand">
              {p.title}
            </h3>
            <p className="text-sm text-gray-600">{p.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}