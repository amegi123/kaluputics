"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery() {
  const [activeVideo, setActiveVideo] = useState(false);

  return (
    <section id="gallery" className="relative py-24 lg:py-32 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.4em] text-trash-red-bright">
            03 — The Collection
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl text-trash-white md:text-7xl">
            RUNWAY
            <span className="text-trash-red-bright"> REIMAGINED</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main editorial spread */}
          <div className="relative lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden border border-trash-white/10">
              <Image
                src="/img/69f87422c34a5-kalu-putik-042533494-16x9.webp"
                alt="Kalu Putik editorial — red cross robe and white recycled couture"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-trash-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-[family-name:var(--font-display)] text-4xl text-trash-white">
                  EDITORIAL
                </p>
                <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver">
                  Dual Look / Shoe Wall Studio
                </p>
              </div>
            </div>
          </div>

          {/* Side stack */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="relative aspect-[3/4] overflow-hidden border border-trash-white/10">
              <Image
                src="/img/1000314301.png"
                alt="Kalu Putik street style with shoe wall backdrop"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="tape absolute -right-2 top-6 px-3 py-1.5 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-widest">
                Street Couture
              </div>
            </div>

            {/* Video showcase */}
            <div
              className="relative aspect-video cursor-pointer overflow-hidden border border-trash-red/30 bg-trash-concrete"
              onClick={() => setActiveVideo(!activeVideo)}
              onKeyDown={(e) => e.key === "Enter" && setActiveVideo(!activeVideo)}
              role="button"
              tabIndex={0}
              aria-label="Play fashion video"
            >
              {!activeVideo ? (
                <>
                  <video
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover opacity-60"
                    poster="/img/69f87422c34a5-kalu-putik-042533494-16x9.webp"
                  >
                    <source
                      src="/img/AQP6srlNX6EXrKEzuU_kFrWSmX4lvIBBLfZJvCQbcsyAQ_A1cVUXeuku53KHk51KVZ2v_8TequsURe0dX1G4wFQDGP5HxVEQ.mp4"
                      type="video/mp4"
                    />
                  </video>
                  <div className="absolute inset-0 flex items-center justify-center bg-trash-black/40">
                    <div className="flex h-16 w-16 items-center justify-center border-2 border-trash-white transition-transform hover:scale-110">
                      <span className="ml-1 text-2xl text-trash-white">▶</span>
                    </div>
                  </div>
                  <p className="absolute bottom-3 left-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-white">
                    Behind the Craft
                  </p>
                </>
              ) : (
                <video
                  autoPlay
                  controls
                  className="h-full w-full object-cover"
                  poster="/img/69f87422c34a5-kalu-putik-042533494-16x9.webp"
                >
                  <source
                    src="/img/AQP6srlNX6EXrKEzuU_kFrWSmX4lvIBBLfZJvCQbcsyAQ_A1cVUXeuku53KHk51KVZ2v_8TequsURe0dX1G4wFQDGP5HxVEQ.mp4"
                    type="video/mp4"
                  />
                </video>
              )}
            </div>
          </div>
        </div>

        {/* Content style pills */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Cinematic Transitions", num: "∞" },
            { label: "Runway Aesthetics", num: "100%" },
            { label: "Personal Confidence", num: "MAX" },
            { label: "Storytelling Through Fashion", num: "01" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between border border-trash-white/10 px-6 py-4"
            >
              <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver">
                {item.label}
              </span>
              <span className="font-[family-name:var(--font-display)] text-2xl text-trash-red-bright">
                {item.num}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
