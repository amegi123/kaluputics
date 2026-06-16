export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-trash-red" />
      <div className="absolute inset-0 opacity-20 grain" />

      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.4em] text-trash-white/70">
          Join the Movement
        </p>
        <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl text-trash-white md:text-8xl lg:text-9xl">
          FOLLOW
          <br />
          @KALUPUTICS
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-trash-white/80">
          Watch trash become treasure. Experience cinematic fashion storytelling
          from one of Ethiopia&apos;s fastest-rising digital creators.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://instagram.com/kaluputics"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-trash-black px-10 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-trash-white transition-all hover:bg-trash-black/80"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com/@kaluputics"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-trash-black px-10 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-trash-black transition-all hover:bg-trash-black hover:text-trash-white"
          >
            TikTok
          </a>
        </div>
      </div>
    </section>
  );
}
