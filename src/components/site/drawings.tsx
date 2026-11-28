"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DRAWINGS, type Drawing } from "@/lib/gallery-data";
import { Reveal, SectionOverline } from "./reveal";

function DrawingCard({ d, index }: { d: Drawing; index: number }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
          aria-label={`Open large view: ${d.title}`}
        >
          <figure className="border hairline bg-cream-deep p-3 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brick/40 group-hover:shadow-[0_24px_50px_-30px_rgba(27,24,21,0.4)]">
            <div className="relative aspect-[2381/3368] overflow-hidden bg-white">
              <Image
                src={d.src}
                alt={d.caption}
                width={d.w}
                height={d.h}
                loading={index > 1 ? "lazy" : "eager"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <figcaption className="px-1 pt-3 pb-1">
              <p className="font-display text-lg leading-snug text-ink">
                {d.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-taupe">
                {d.caption}
              </p>
            </figcaption>
          </figure>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl border hairline bg-cream p-4 md:p-6">
        <DialogTitle className="font-display text-2xl text-ink">
          {d.title}
        </DialogTitle>
        <DialogDescription className="text-sm text-ink-soft">
          {d.caption}
        </DialogDescription>
        <div className="mt-2 max-h-[70vh] overflow-y-auto border hairline bg-white">
          <Image
            src={d.src}
            alt={d.caption}
            width={d.w}
            height={d.h}
            className="h-auto w-full"
          />
        </div>
        <DialogClose className="sr-only">Close</DialogClose>
      </DialogContent>
    </Dialog>
  );
}

export function Drawings() {
  const [count] = useState(DRAWINGS.length);
  return (
    <section id="drawings" className="scroll-mt-24" aria-label="Plans and sections">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <SectionOverline index="05" label="Plans & sections" />
          <h2 className="mt-4 font-display font-light text-4xl md:text-6xl leading-tight text-ink">
            The drawings
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] md:text-base leading-relaxed text-ink-soft">
            Scale 1/50. Click any drawing to view it in full — {count} boards,
            from the furnished ground floor to the four sections that reveal how
            light falls into the hall.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DRAWINGS.map((d, i) => (
            <Reveal key={d.src} delay={(i % 3) * 0.08} y={22}>
              <DrawingCard d={d} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
