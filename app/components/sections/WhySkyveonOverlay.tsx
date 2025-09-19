// app/components/sections/WhySkyveonOverlay.tsx
"use client";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function WhySkyveonOverlay({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      id="why-skyveon-overlay"
      className="fixed inset-0 z-[60] flex items-start justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
    >
      {/* backdrop */}
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* panel */}
      <div
        className="
          relative z-[61] w-full max-w-4xl rounded-2xl bg-white shadow-2xl
          ring-1 ring-gray-200 overflow-hidden
          animate-in fade-in zoom-in-95 duration-200
        "
      >
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-xl font-semibold">
            Why <span className="brand-gradient-text">Skyveon</span>?
          </h2>
        </div>

        <div className="px-6 py-6 space-y-6">
          <section>
            <h3 className="text-base font-semibold">Cross-stack, by design</h3>
            <p className="mt-2 text-gray-600">
              Cloud, data, platforms, Workday/Salesforce, and pragmatic AI—engineered to
              work together without breaking the whole. Golden paths, IaC guardrails, and
              runbooks keep teams shipping safely.
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-3">
            <div className="card p-4">
              <p className="text-sm font-medium">Measured outcomes</p>
              <p className="mt-1 text-sm text-gray-600">
                SLIs/SLOs from day one; reliability, accuracy, cycle time, unit cost.
              </p>
            </div>
            <div className="card p-4">
              <p className="text-sm font-medium">Security first</p>
              <p className="mt-1 text-sm text-gray-600">
                HIPAA, SOC2, GDPR; privacy-by-design and least-privilege access.
              </p>
            </div>
            <div className="card p-4">
              <p className="text-sm font-medium">Elite engineering</p>
              <p className="mt-1 text-sm text-gray-600">
                SRE playbooks, incident drills, change budgets, and automated tests.
              </p>
            </div>
          </section>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <a
            href="/solutions"
            className="pill hover:shadow-sm"
            onClick={onClose}
          >
            Explore Solutions →
          </a>
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}