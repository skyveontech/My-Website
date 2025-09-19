// app/components/sections/AboutIntro.tsx
export default function AboutIntro() {
  return (
    <section id="about-intro" className="relative py-20 bg-white text-gray-900">
      <div className="mx-auto max-w-5xl px-4 md:px-6 grid gap-16 md:grid-cols-2">
        {/* What we are */}
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">What we are</h3>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            A technology company that takes initiatives from concept to production and hands
            them over with documentation and clear ownership. We combine product discipline
            with platform depth to deliver outcomes that last.
          </p>
        </div>

        {/* What we do */}
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">What we do</h3>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Strategy → engineering → integration → operations. Security and governance by design.
            Every engagement is measured against business KPIs such as cycle time, reliability,
            cost, and adoption.
          </p>
        </div>
      </div>
    </section>
  );
}