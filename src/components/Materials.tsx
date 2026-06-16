const materials = [
  {
    name: "Plastic Bags",
    icon: "🛍",
    desc: "Woven into sculptural textiles with runway-ready drape and structure.",
  },
  {
    name: "Aluminum Cans",
    icon: "🥫",
    desc: "Crushed and reformed into metallic armor-like couture pieces.",
  },
  {
    name: "Used Tires",
    icon: "⭕",
    desc: "Transformed into bold accessories and structural fashion elements.",
  },
  {
    name: "Cardboard",
    icon: "📦",
    desc: "Layered and shaped into architectural silhouettes and headpieces.",
  },
  {
    name: "Bottle Caps",
    icon: "🔘",
    desc: "Assembled into shimmering mosaic textures and embellishments.",
  },
  {
    name: "Street Waste",
    icon: "♻",
    desc: "Everyday discarded objects reimagined as high-fashion statements.",
  },
];

export default function Materials() {
  return (
    <section id="materials" className="relative bg-trash-concrete/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.4em] text-trash-red-bright">
              02 — Raw Materials
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl text-trash-white md:text-7xl">
              FROM WASTE
              <br />
              TO WEARABLE ART
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-trash-silver">
            No expensive fabrics. No luxury labels. Just vision, hands, and
            whatever the streets discard.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {materials.map((mat, i) => (
            <article
              key={mat.name}
              className="group relative overflow-hidden border border-trash-white/10 bg-trash-black p-8 transition-all hover:border-trash-red/50 hover:bg-trash-black/80"
            >
              <span className="absolute right-4 top-4 font-[family-name:var(--font-mono)] text-xs text-trash-white/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-4xl">{mat.icon}</span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl tracking-wide text-trash-white transition-colors group-hover:text-trash-red-bright">
                {mat.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-trash-silver">
                {mat.desc}
              </p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-trash-red transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
