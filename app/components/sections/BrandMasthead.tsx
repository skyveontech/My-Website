// app/components/sections/BrandMasthead.tsx
"use client";

import { useState } from "react";
import WhySkyveonOverlay from "../sections/WhySkyveonOverlay";

export default function BrandMasthead() {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-label="Skyveon hero"
      className="
        relative isolate overflow-visible
        bg-transparent
        pt-2 md:pt-4 pb-6
        min-h-[420px] md:min-h-[520px]
      "
    >
      {/* Soft vignette (keeps subtle depth without flat color) */}
      <div className="hero-vignette absolute inset-0 -z-10" />

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* logo */}
        <div className="flex items-center justify-center">
          <img
            src="/logo-full.png"
            alt="Skyveontech"
            className="
              select-none
              -mt-14 md:-mt-20
              h-[260px] w-auto sm:h-[300px] md:h-[360px] lg:h-[420px] xl:h-[460px]
              transition-transform duration-700
            "
            loading="eager"
            decoding="async"
          />
        </div>

        {/* headline */}
        <h1 className="mt-1 md:mt-0 text-center text-[36px] md:text-[60px] leading-[1.08] font-extrabold tracking-tight">
          Engineering that <span className="brand-gradient-text">ships</span> and{" "}
          <span className="brand-gradient-text">scales</span>.
        </h1>

        {/* subcopy */}
        <p className="mx-auto mt-3 md:mt-2 max-w-3xl text-center text-[16px] md:text-lg text-gray-600">
          We design, build, and operate modern systems—apps, cloud foundations, data platforms,
          Workday & Salesforce, and pragmatic AI—engineered for reliability, security, and scale.
        </p>

        {/* CTA */}
        <div className="mt-6 md:mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="
              relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 md:px-8 md:py-4
              font-semibold text-white
              bg-gradient-to-r from-brand to-brand-secondary
              shadow-sm transition hover:scale-[1.03] active:scale-[0.995]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand
              text-[15px] md:text-[16px]
            "
            aria-haspopup="dialog"
            aria-controls="why-skyveon-overlay"
          >
            Why Skyveon? <span aria-hidden>→</span>
          </button>
        </div>
      </div>

      {/* overlay */}
      <WhySkyveonOverlay open={open} onClose={() => setOpen(false)} />
    </section>
  );
}