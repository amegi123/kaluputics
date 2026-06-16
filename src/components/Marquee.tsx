const items = [
  "WASTE IS WEALTH",
  "♻ SUSTAINABLE COUTURE",
  "ETHIOPIAN INNOVATION",
  "3.5M+ FOLLOWERS",
  "AVANT-GARDE SILHOUETTES",
  "TRASH TO RUNWAY",
  "AFRICAN FASHION REVOLUTION",
  "RECYCLED LUXURY",
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-trash-white/10 bg-trash-red py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-8 font-[family-name:var(--font-display)] text-2xl tracking-widest text-trash-white md:text-3xl"
          >
            {item}
            <span className="mx-8 text-trash-white/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
