"use client";

import Image from "next/image";
import { ArrowDown, Github } from "lucide-react";
import { motion } from "framer-motion";
import { AUTHOR, GITHUB_URL, HERO_STATS } from "@/lib/gallery-data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      aria-label="Introduction"
    >
      {/* ghost kanji watermark */}
      <span
        aria-hidden="true"
        className="ghost-kanji font-jp pointer-events-none absolute -right-8 top-16 select-none text-[42vw] md:text-[26rem] leading-none"
      >
        間
      </span>

      <div className="mx-auto max-w-6xl px-5 md:px-8 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* ---- text column ---- */}
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="spaced-caps text-[11px] md:text-xs text-brick font-medium"
            >
              {AUTHOR.name} — {AUTHOR.class} · {AUTHOR.year}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display font-light leading-[0.95] text-ink"
            >
              <span className="block text-6xl md:text-8xl tracking-tight">
                MA <span className="font-jp font-normal text-brick">間</span>
              </span>
              <span className="mt-4 block font-display italic text-2xl md:text-4xl text-ink-soft">
                Architecture as interval
              </span>
              <span className="mt-2 block text-sm md:text-base text-taupe tracking-wide">
                L&rsquo;architecture comme intervalle
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-[15px] md:text-base leading-relaxed text-ink-soft"
            >
              MA / 間 explores the relationship between space, light and human
              perception. Built on the Japanese concept of{" "}
              <em className="font-display text-lg">ma</em>, the project shapes
              an architecture where solids and voids dialogue to create spatial
              sequences — an artistic and cultural place where architecture
              becomes a true medium of expression and experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#concept"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm text-cream transition-colors hover:bg-brick"
              >
                Explore the project
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-ink/25 px-7 py-3.5 text-sm text-ink transition-colors hover:border-brick hover:text-brick"
              >
                <Github className="h-4 w-4" />
                Source code
              </a>
            </motion.div>

            {/* stats */}
            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid grid-cols-2 gap-px overflow-hidden border hairline bg-hairline sm:grid-cols-4"
            >
              {HERO_STATS.map((s) => (
                <div key={s.label} className="flex flex-col bg-cream px-4 py-5">
                  <dt className="order-2 mt-1.5 text-[11px] uppercase tracking-widest text-taupe">
                    {s.label}
                  </dt>
                  <dd className="order-1 font-display text-2xl md:text-[1.7rem] text-ink">
                    {s.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ---- image column ---- */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <div className="relative border hairline bg-cream-deep p-3 md:p-4">
              <div className="relative aspect-[1264/848] overflow-hidden">
                <Image
                  src="/images/reception-render.jpg"
                  alt="Gallery Ma entrance — patinated metal reception desk against a white brick wall, with the kanji 間"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between px-1 pt-3 text-[11px] uppercase tracking-widest text-taupe">
                <span>Entrance — reception</span>
                <span className="font-jp normal-case text-brick text-sm">
                  間
                </span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>

      {/* concept words strip */}
      <div className="border-y hairline bg-cream-deep/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 md:px-8 py-5">
          {[
            ["Space", "Espace"],
            ["Light", "Lumière"],
            ["Perception", "Perception"],
          ].map(([en, fr], i) => (
            <div key={en} className="flex items-baseline gap-3">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mr-6 hidden h-px w-10 bg-brick/50 sm:inline-block"
                />
              )}
              <span className="spaced-caps text-xs md:text-sm text-ink">
                {en}
              </span>
              <span className="font-display italic text-sm text-taupe">
                {fr}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
