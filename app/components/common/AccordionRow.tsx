"use client";

import { useState } from "react";

type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export default function AccordionRow({ title, subtitle, children, defaultOpen=false }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white transition hover:shadow-sm">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="group flex w-full items-start justify-between gap-6 px-6 py-5 text-left"
      >
        <div>
          <div className="text-lg font-semibold text-gray-900">{title}</div>
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>

        {/* plus icon */}
        <span
          aria-hidden
          className={[
            "mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 text-gray-600",
            "transition group-hover:border-brand group-hover:text-brand",
            open ? "rotate-45" : "",
          ].join(" ")}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M5 1h2v10H5zM1 5h10v2H1z" />
          </svg>
        </span>
      </button>

      <div
        className={[
          "grid overflow-hidden transition-[grid-template-rows]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="min-h-0 px-6 pb-6">
          <div className="text-gray-700 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}