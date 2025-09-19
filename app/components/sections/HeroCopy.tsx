// app/components/sections/HeroCopy.tsx
export default function HeroCopy() {
  return (
    <section className="relative py-20 text-gray-900 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EEF2F7]">
      <div className="mx-auto max-w-4xl px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
          The Cross-Stack Technology Company
        </h2>
        <p className="mt-6 text-lg md:text-xl text-gray-600">
          We design, build, and operate modern systems: full stack apps, cloud foundations,
          data platforms, Workday and Salesforce, and pragmatic AI. Everything is engineered
          for reliability, security, and scale.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#solutions"
            className="rounded-xl border border-brand.secondary/40 px-6 py-3 text-sm font-semibold text-gray-900 hover:bg-brand.secondary/10 transition"
          >
            Our solutions
          </a>
          <a
            href="#contact"
            className="rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand.secondary transition"
          >
            Speak with an expert
          </a>
        </div>
      </div>
    </section>
  );
}