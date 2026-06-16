export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.4em] text-trash-red-bright">
              01 — Who is Kalu Putik?
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-none text-trash-white md:text-7xl">
              THE KHABY LAME
              <br />
              <span className="text-stroke text-trash-red-bright">OF HIGH</span>
              <br />
              FASHION
            </h2>
          </div>

          <div className="space-y-6 text-trash-silver">
            <p className="text-lg leading-relaxed">
              Born <strong className="text-trash-white">Kaleab</strong> from the{" "}
              <strong className="text-trash-white">Tigray Region of Ethiopia</strong>,
              Kalu Putik — widely known as{" "}
              <strong className="text-trash-red-bright">@kaluputics</strong> — is a
              viral fashion designer and self-taught artist who transforms discarded
              materials into extraordinary couture.
            </p>
            <p className="leading-relaxed">
              Operating independently with limited resources, he designs striking
              pieces featuring bold silhouettes, avant-garde aesthetics, and
              remarkable craftsmanship — turning items often considered worthless
              into wearable works of art.
            </p>
            <p className="leading-relaxed">
              His cinematic social media videos showcase smooth visual transitions,
              high-fashion runway aesthetics, and charismatic storytelling that has
              captivated audiences worldwide.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {["Designer", "Content Creator", "Sustainability Advocate", "Model"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="border border-trash-white/20 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
