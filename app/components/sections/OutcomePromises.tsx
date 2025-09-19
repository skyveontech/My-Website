"use client";

import { Globe2, Zap, Award } from "lucide-react";

export default function SkyveonEdge() {
  const edge = [
    {
      title: "Global Trust",
      desc: "Chosen by Fortune 500s and startups alike, Skyveon systems power millions of users across continents every single day.",
      icon: <Globe2 className="h-7 w-7 text-brand" />,
    },
    {
      title: "Innovation at Core",
      desc: "With proprietary accelerators, AI-driven playbooks, and bleeding-edge architectures, we ensure you leap ahead — not just catch up.",
      icon: <Zap className="h-7 w-7 text-brand" />,
    },
    {
      title: "Elite Engineering Culture",
      desc: "Our teams are ex-FAANG and ex-unicorn engineers obsessed with reliability, design elegance, and measurable excellence.",
      icon: <Award className="h-7 w-7 text-brand" />,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
        The <span className="brand-gradient-text">Skyveon Edge</span>
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {edge.map((item) => (
          <div
            key={item.title}
            className="card p-8 flex flex-col items-start hover:shadow-lg hover:-translate-y-1 transition-transform"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}