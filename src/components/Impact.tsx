const stats = [
  { value: "3.5M+", label: "Followers", sub: "Instagram & TikTok combined" },
  { value: "100%", label: "Recycled", sub: "Zero traditional luxury fabrics" },
  { value: "Global", label: "Recognition", sub: "From Tigray to the world stage" },
];

const values = [
  "Sustainability",
  "Resourcefulness",
  "Creativity",
  "Environmental Awareness",
  "African Innovation",
];

export default function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(196,30,30,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.4em] text-trash-red-bright">
            04 — Global Impact
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl text-trash-white md:text-7xl">
            REDEFINING
            <br />
            <span className="text-stroke text-trash-red-bright">FASHION</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid gap-px bg-trash-white/10 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-trash-black px-8 py-12 text-center md:py-16"
            >
              <p className="font-[family-name:var(--font-display)] text-6xl text-trash-red-bright md:text-8xl">
                {stat.value}
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl tracking-wide text-trash-white">
                {stat.label}
              </p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Celebrity recognition */}
        <div className="mt-16 grid gap-8 border border-trash-white/10 bg-trash-concrete/20 p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-trash-gold">
              Celebrity Attention
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-4xl text-trash-white md:text-5xl">
              NOTICED BY
              <br />
              <span className="text-trash-red-bright">SZA</span>
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-trash-silver">
              Grammy Award-winning singer SZA is among the major international
              celebrities who have been captivated by Kalu&apos;s innovative
              designs — amplifying his visibility on the global stage.
            </p>
          </div>

          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-trash-silver">
              What His Work Represents
            </p>
            <ul className="mt-4 space-y-3">
              {values.map((val) => (
                <li
                  key={val}
                  className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-sm uppercase tracking-wider text-trash-white"
                >
                  <span className="h-px w-8 bg-trash-red" />
                  {val}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quote */}
        <blockquote className="mt-16 border-l-2 border-trash-red py-2 pl-8">
          <p className="font-[family-name:var(--font-display)] text-3xl leading-snug text-trash-white md:text-4xl">
            &ldquo;Discarded street waste transformed into viral couture — proving
            imagination turns the ordinary into the extraordinary.&rdquo;
          </p>
          <footer className="mt-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-trash-silver">
            — A new voice in sustainable fashion
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
