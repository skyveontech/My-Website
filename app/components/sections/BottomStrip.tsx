"use client";

export default function BottomStrip() {
  const items = ["Cloud", "Data", "Platforms", "Workday", "Salesforce", "Pragmatic AI"];

  return (
    <div className="relative">
      {/* thin orange divider */}
      <div className="h-[3px] w-full bg-gradient-to-r from-brand via-brand/80 to-brand-secondary" />

      {/* content row */}
      <div className="bg-white/90 supports-[backdrop-filter]:backdrop-blur border-t border-orange-200/50">
        <div className="mx-auto max-w-7xl px-4 py-2 md:px-6">
          {/* top row */}
          <div className="flex items-center justify-between">
            {/* left: tagline */}
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="inline-block h-2 w-2 rounded-full bg-brand animate-[pulse_2s_ease-in-out_infinite]" />
              <span className="font-medium">The Cross-Stack Technology Company</span>
            </div>

            {/* right: compact list */}
            <div className="hidden md:flex items-center gap-4 text-xs text-gray-600">
              {items.map((t) => (
                <span
                  key={t}
                  className="hover:text-brand transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* bottom: copyright */}
          <p className="mt-2 text-center text-xs text-gray-500">
            © 2025 Skyveon®. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}