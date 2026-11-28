"use client";

import Image from "next/image";
import { MaDivider, Reveal, SectionOverline } from "./reveal";

export function Concept() {
  return (
    <section id="concept" className="scroll-mt-24" aria-label="Concept">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <SectionOverline index="01" label="The interval" />
          <h2 className="mt-4 font-display font-light text-4xl md:text-6xl leading-tight text-ink">
            The space between things
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-16 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* text */}
          <div className="space-y-6">
            <Reveal delay={0.05}>
              <p className="text-[15px] md:text-base leading-relaxed text-ink-soft">
                In Japan, <em className="font-display text-lg">ma</em> (間) names
                the interval — the lived pause between two things: the breath
                between two walls, the silence between two sounds, the emptiness
                that gives form its meaning. The project adopts it as a working
                tool. It is not the room that matters first, but what happens{" "}
                <span className="text-brick">between</span> the rooms.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[15px] md:text-base leading-relaxed text-ink-soft">
                Solids and voids are composed like a score: compression, then
                opening; shadow, then light. Walls, changes of floor and curved
                partitions set a rhythm that guides visitors without ever
                imposing a direction — the sequence is read with the body. The
                void that surrounds each accent is what sets it off and gives
                the space its breath.
              </p>
            </Reveal>
            <Reveal delay={0.19}>
              <p className="text-[15px] md:text-base leading-relaxed text-ink-soft">
                The goal is to design an artistic and cultural place where
                architecture itself becomes a medium of expression and
                experience: a gallery conceived as an interval — a frame offered
                to the works, and to those who come to meet them.
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <blockquote className="mt-10 border-l-2 border-brick pl-6 md:pl-8">
                <p className="font-display italic text-2xl md:text-[2rem] leading-snug text-ink">
                  &ldquo;Spiritual is the best word I can use.&rdquo;
                </p>
                <cite className="mt-3 block text-xs uppercase tracking-widest text-taupe not-italic">
                  Kanye West — aka YE, from the project board
                </cite>
              </blockquote>
            </Reveal>
          </div>

          {/* images */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="ghost-kanji font-jp pointer-events-none absolute -left-10 -top-8 text-[11rem] leading-none hidden md:block"
            >
              間
            </span>
            <Reveal delay={0.1} className="relative z-10 w-[78%]">
              <div className="border hairline bg-cream-deep p-3">
                <div className="relative aspect-[803/840] overflow-hidden">
                  <Image
                    src="/images/concept-silhouette.jpg"
                    alt="Visitor silhouette walking among hanging artworks in a bright room"
                    width={803}
                    height={840}
                    sizes="(max-width: 1024px) 78vw, 34vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal
              delay={0.2}
              className="relative z-20 -mt-16 ml-auto w-[62%] md:-mt-24"
            >
              <div className="border hairline bg-cream-deep p-3 shadow-[0_24px_60px_-30px_rgba(27,24,21,0.35)]">
                <div className="relative aspect-[589/878] overflow-hidden">
                  <Image
                    src="/images/concept-gallery-bw.jpg"
                    alt="Black-and-white view of an exhibition hall with visitors between hanging works"
                    width={589}
                    height={878}
                    sizes="(max-width: 1024px) 62vw, 27vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <MaDivider />
    </section>
  );
}
