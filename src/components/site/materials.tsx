"use client";

import Image from "next/image";
import { MATERIALS } from "@/lib/gallery-data";
import { Reveal, SectionOverline } from "./reveal";

export function Materials() {
  return (
    <section id="materials" className="scroll-mt-24" aria-label="Materials">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <SectionOverline index="02" label="Matter & surface" />
          <h2 className="mt-4 font-display font-light text-4xl md:text-6xl leading-tight text-ink">
            Materials &amp; surfaces
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] md:text-base leading-relaxed text-ink-soft">
            Seven materials compose the palette: mineral whites for light and
            purity, a continuous concrete base, patinated white brick for
            memory, one Tunisian accent of zellige, a dark wooden floor to guide
            the path, a soft cream that unifies — and a fragment-rich terrazzo
            that ties the whole board together.
          </p>
        </Reveal>

        {/* boards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal delay={0.05}>
            <figure className="border hairline bg-cream-deep p-3 h-full">
              <div className="relative aspect-[1088/640] overflow-hidden">
                <Image
                  src="/images/materials-nuancier.jpg"
                  alt="Colour swatch board — creams, beiges, terracotta, grey and black"
                  width={1088}
                  height={640}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-1 pt-3 text-[11px] uppercase tracking-widest text-taupe">
                Colour chart — nuancier du projet
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.15}>
            <figure className="border hairline bg-cream-deep p-3 h-full">
              <div className="relative aspect-[1094/912] overflow-hidden">
                <Image
                  src="/images/materials-moodboard.jpg"
                  alt="Material mood board — wood, brick, stone and hardware samples"
                  width={1094}
                  height={912}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-1 pt-3 text-[11px] uppercase tracking-widest text-taupe">
                Material mood board
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* material cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MATERIALS.map((m, i) => (
            <Reveal
              key={m.id}
              delay={(i % 3) * 0.08}
              className={i === 6 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <article className="group h-full border hairline bg-[#FCFAF6] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brick/40 hover:shadow-[0_20px_50px_-28px_rgba(124,47,34,0.35)]">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-taupe">
                    {m.brand}
                  </p>
                  <div className="flex gap-1.5">
                    {m.chips.map((c) => (
                      <span
                        key={c}
                        aria-hidden="true"
                        className="h-5 w-5 rounded-full border border-ink/10"
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium leading-snug text-ink">
                  {m.name}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-brick">
                  {m.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {m.description}
                </p>
              </article>
            </Reveal>
          ))}

          {/* ma note card fills the 8th slot of the 3-col grid */}
          <Reveal delay={0.16} className="hidden lg:block">
            <div className="flex h-full flex-col items-start justify-between border border-brick/30 bg-brick/[0.06] p-6">
              <span className="font-jp text-4xl text-brick" aria-hidden="true">
                間
              </span>
              <p className="mt-6 font-display italic text-xl leading-snug text-ink">
                The void around each material is what sets it off — the palette
                breathes.
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-widest text-taupe">
                Principle of ma applied to matter
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
