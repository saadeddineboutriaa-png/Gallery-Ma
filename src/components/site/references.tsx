"use client";

import Image from "next/image";
import { REFERENCES, type Reference } from "@/lib/gallery-data";
import { Reveal, SectionOverline } from "./reveal";

function ReferenceBlock({ reference: r }: { reference: Reference }) {
  const dark = !!r.dark;
  return (
    <article
      className={
        dark
          ? "relative overflow-hidden bg-night text-cream"
          : "bg-cream"
      }
      aria-label={`${r.architect} — ${r.project}`}
    >
      {dark && (
        <span
          aria-hidden="true"
          className="ghost-kanji-light font-jp pointer-events-none absolute -right-6 -top-10 text-[16rem] leading-none hidden md:block"
        >
          間
        </span>
      )}
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <SectionOverline
            index={dark ? "04·B" : "04·A"}
            label="Reference"
            dark={dark}
          />
          <h3
            className={`mt-4 font-display font-light text-4xl md:text-5xl leading-tight ${
              dark ? "text-cream" : "text-ink"
            }`}
          >
            {r.architect}
            <span className={dark ? "text-[#c9876f]" : "text-brick"}> — </span>
            <span className="italic">{r.project}</span>
          </h3>
        </Reveal>

        {/* keywords */}
        <div className="mt-12 grid gap-px overflow-hidden bg-hairline md:grid-cols-3 border hairline">
          {r.keywords.map((k, i) => (
            <Reveal key={k.en} delay={i * 0.08} className="h-full" y={18}>
              <div
                className={`h-full px-6 py-7 ${
                  dark ? "bg-night" : "bg-cream"
                }`}
              >
                <p
                  className={`font-jp text-[11px] tracking-[0.3em] ${
                    dark ? "text-[#c9876f]" : "text-brick"
                  }`}
                >
                  {k.fr}
                </p>
                <p
                  className={`mt-2 font-display text-3xl font-light ${
                    dark ? "text-cream" : "text-ink"
                  }`}
                >
                  {k.en}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    dark ? "text-cream/70" : "text-ink-soft"
                  }`}
                >
                  {k.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* influence text */}
        <Reveal delay={0.1}>
          <p
            className={`mt-10 max-w-3xl text-[15px] md:text-base leading-relaxed ${
              dark ? "text-cream/75" : "text-ink-soft"
            }`}
          >
            {r.influence}
          </p>
        </Reveal>

        {/* image strip */}
        <div className="mt-12 grid grid-cols-3 gap-4 md:gap-6">
          {r.images.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.1} y={20}>
              <figure
                className={`overflow-hidden border ${
                  dark ? "border-[#f7f4ef]/15" : "hairline"
                }`}
              >
                <div className="relative h-44 md:h-72">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.w}
                    height={img.h}
                    sizes="(max-width: 768px) 33vw, 30vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}

export function References() {
  return (
    <section id="references" className="scroll-mt-24" aria-label="Architectural references">
      <div className="mx-auto max-w-6xl px-5 md:px-8 pt-20 md:pt-28">
        <Reveal>
          <SectionOverline index="04" label="References" />
          <h2 className="mt-4 font-display font-light text-4xl md:text-6xl leading-tight text-ink">
            Two masters of light
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] md:text-base leading-relaxed text-ink-soft">
            La Menil Collection and the Church of the Light frame the project:
            one for the museum handling of zenithal light, the other for the
            spiritual power of shadow and raw concrete.
          </p>
        </Reveal>
      </div>
      <div className="mt-14 md:mt-16">
        {REFERENCES.map((r) => (
          <ReferenceBlock key={r.id} reference={r} />
        ))}
      </div>
    </section>
  );
}
