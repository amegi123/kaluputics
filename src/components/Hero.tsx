"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden grain">
      {/* Video background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-40"
          poster="/img/69f87422c34a5-kalu-putik-042533494-16x9.webp"
        >
          <source
            src="/img/AQMvGAnuC3oSciCxuFEzKpCD8sQUrLHod5Q601nfxSj_sGhXwmHDAEmS-pYE9eycvHOHmfodUFiad1BDc5GwDM4_HerHOSnw.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-trash-black/60 via-trash-black/40 to-trash-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,30,30,0.15),transparent_60%)]" />
      </div>

      {/* Decorative torn edge */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-trash-black [clip-path:polygon(0_40%,5%_60%,10%_35%,15%_55%,20%_30%,25%_50%,30%_35%,35%_55%,40%_25%,45%_45%,50%_30%,55%_50%,60%_35%,65%_55%,70%_30%,75%_50%,80%_35%,85%_55%,90%_30%,95%_50%,100%_35%,100%_100%,0_100%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 pb-24 pt-32 lg:px-8 lg:pb-32">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          {/* Left: Typography */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.4em] text-trash-red-bright">
              @kaluputics — Tigray, Ethiopia
            </p>

            <h1 className="font-[family-name:var(--font-display)] leading-[0.85]">
              <span className="block text-[clamp(4rem,12vw,10rem)] text-trash-white">
                TRASH
              </span>
              <span className="block text-[clamp(4rem,12vw,10rem)] text-stroke-thick text-trash-red-bright">
                TO
              </span>
              <span className="block text-[clamp(4rem,12vw,10rem)] text-trash-white">
                COUTURE
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-trash-silver lg:text-lg">
              Self-taught artist transforming discarded plastic, aluminum, tires,
              and cardboard into extraordinary high-fashion — proving creativity
              redefines what luxury means.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="https://instagram.com/kaluputics"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-trash-red px-8 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-trash-white transition-all hover:bg-trash-red-bright"
              >
                <span className="relative z-10">Watch the Magic</span>
                <span className="absolute inset-0 -translate-x-full bg-trash-red-bright transition-transform group-hover:translate-x-0" />
              </a>
              <a
                href="#about"
                className="border border-trash-white/30 px-8 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-trash-white transition-all hover:border-trash-white hover:bg-trash-white/5"
              >
                Discover More
              </a>
            </div>
          </div>

          {/* Right: Hero image */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden border border-trash-white/10">
              <Image
                src="/img/1000314301.png"
                alt="Kalu Putik in avant-garde trash fashion outfit"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-trash-black/80 via-transparent to-transparent" />

              {/* Floating label */}
              <div className="tape absolute -left-3 top-8 px-4 py-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-white">
                SS26 / Waste Collection
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-[family-name:var(--font-display)] text-3xl text-trash-white">
                  KALU PUTIK
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver">
                  Designer · Model · Visionary
                </p>
              </div>
            </div>

            {/* Decorative offset frame */}
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full border border-trash-red/40" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-trash-silver">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-trash-red to-transparent animate-float" />
        </div>
      </div>
    </section>
  );
}
