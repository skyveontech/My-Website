// app/about/page.tsx
export default function AboutPage() {
  return (
    <section className="relative py-20">
      {/* Overlay to let aurora bend into this section */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* soft blur so aurora looks smooth */}
        <div className="absolute inset-0 [backdrop-filter:blur(2px)]"></div>
        {/* radial mask so it “bends” around heading */}
        <div className="absolute inset-0 [mask-image:radial-gradient(120%_80%_at_50%_0%,#000_40%,transparent_85%)]"></div>
      </div>

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12">
          About <span className="brand-gradient-text">Us</span>
        </h1>

        {/* Story + Values grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left – emotional story */}
          <div className="space-y-6 text-gray-700">
            <p className="text-lg leading-relaxed">
              Every company has a beginning. Ours started with a group of engineers who were more
              than just coders—they were dreamers. What began as curiosity, side projects, and
              late-night builds slowly transformed into an industry force. Today, those same IT
              enthusiasts have become veterans, guiding enterprises through some of the most complex
              technology shifts of our era.
            </p>
            <p className="text-lg leading-relaxed">
              We are not here to sell buzzwords. We are here to design and deliver systems that
              actually <strong>work</strong>. From setting up resilient <em>cloud foundations</em>,
              to building enterprise-grade <em>data platforms</em>, to integrating mission-critical
              platforms like <em>Workday</em> and <em>Salesforce</em>, and finally to responsibly
              embedding <em>AI into business workflows</em>—we’ve proven that vision can scale into
              real impact.
            </p>
            <p className="text-lg leading-relaxed">
              Our DNA is built on relentless curiosity, disciplined engineering, and a refusal to
              compromise on reliability or security. It’s this mix of energy and rigor that lets us
              transform what once felt like IT &quot;dreams&quot; into outcomes that leaders and users can
              trust.
            </p>
          </div>

          {/* Right – visual card for principles */}
          <div className="rounded-2xl bg-white/70 backdrop-blur-sm shadow-md border border-white/40 p-8">
            <h3 className="text-2xl font-semibold brand-gradient-text mb-6 text-center">
              Our Guiding Principles
            </h3>
            <ul className="space-y-5 text-gray-700">
              <li>
                <strong className="text-gray-900">⚡ Outcomes over optics:</strong>{" "}
                We measure success in shipped systems, not in glossy slides.
              </li>
              <li>
                <strong className="text-gray-900">🔒 Security by default:</strong>{" "}
                Privacy, compliance, and governance are built in—not bolted on.
              </li>
              <li>
                <strong className="text-gray-900">👩‍💻 Human-centric engineering:</strong>{" "}
                Technology only matters when it empowers the people who use it.
              </li>
              <li>
                <strong className="text-gray-900">📑 Knowledge transfer:</strong>{" "}
                We document, teach, and hand over so solutions live long after launch.
              </li>
            </ul>
          </div>
        </div>

        {/* Why choose us */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center mb-10 brand-gradient-text">
            Why Teams Choose Us
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Accountable Builders",
                desc: "One team that owns the journey end-to-end. No hand-offs, no excuses."
              },
              {
                title: "Engineering Discipline",
                desc: "Structured delivery with real metrics—uptime, cycle time, defect rates."
              },
              {
                title: "Depth Across Stacks",
                desc: "Cloud, Data, AI, Workday & Salesforce. Not just breadth, but proven mastery."
              },
              {
                title: "Operable Outcomes",
                desc: "We don’t stop at launch. We ensure systems keep running at scale."
              },
            ].map((card, i) => (
              <div key={i} className="card p-6 flex flex-col justify-between">
                <h4 className="font-semibold mb-3">{card.title}</h4>
                <p className="text-sm text-gray-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing big statement */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <p className="text-xl font-semibold text-gray-800 leading-relaxed">
            We are builders at heart—engineers who turned enthusiasm into expertise.  
            Our mission is simple: <span className="brand-gradient-text">
            make technology deliver real outcomes</span>, without the noise.
          </p>
        </div>
      </div>
    </section>
  );
}