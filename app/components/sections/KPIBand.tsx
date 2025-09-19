// app/components/sections/KPIBand.tsx
"use client";
import { useEffect, useState } from "react";

type KPI = {
  label: string;
  value: number;
  suffix?: string;
};

const kpis: KPI[] = [
  { label: "Projects Delivered", value: 120, suffix: "+" },
  { label: "Enterprise Clients", value: 45, suffix: "+" },
  { label: "Global Industries Served", value: 12 },
  { label: "Team Members", value: 200, suffix: "+" },
];

export default function KPIBand() {
  const [counts, setCounts] = useState(kpis.map(() => 0));

  // simple count-up animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((c, i) => {
          if (c < kpis[i].value) {
            return c + Math.ceil(kpis[i].value / 40); // adjust speed here
          }
          return kpis[i].value;
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-14 bg-gradient-to-r from-brand/10 via-white to-brand.secondary/10">
      <div className="mx-auto max-w-7xl px-4 md:px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
        {kpis.map((kpi, i) => (
          <div key={i}>
            <p className="text-4xl font-bold text-gray-900">
              {counts[i]}
              {kpi.suffix}
            </p>
            <p className="mt-2 text-sm font-medium text-gray-600">{kpi.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}