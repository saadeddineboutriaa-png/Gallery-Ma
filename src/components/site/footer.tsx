"use client";

import { ArrowUp, Github } from "lucide-react";
import { AUTHOR, GITHUB_URL } from "@/lib/gallery-data";
import { MaDivider } from "./reveal";

export function SiteFooter() {
  return (
    <footer
      className="mt-auto bg-night text-cream"
      aria-label="Footer"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_0.8fr]">
          <div>
            <p className="font-display text-3xl font-light">
              Gallery Ma{" "}
              <span className="font-jp text-[#c9876f]">間</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
              An artistic and cultural place where solids and voids dialogue —
              architecture as a medium of expression and experience.
            </p>
          </div>

          <div className="text-sm">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cream/45">
              Author
            </p>
            <p className="mt-3 font-display text-xl">{AUTHOR.name}</p>
            <p className="mt-1 text-cream/60">
              {AUTHOR.class} — {AUTHOR.year}
            </p>
            <p className="mt-1 text-cream/60">
              Interior architecture — gallery project
            </p>
          </div>

          <div className="text-sm">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cream/45">
              Code
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-cream/25 px-5 py-2.5 text-sm transition-colors hover:border-[#c9876f] hover:text-[#c9876f]"
            >
              <Github className="h-4 w-4" />
              Source on GitHub
            </a>
            <a
              href="#top"
              className="mt-4 flex items-center gap-2 text-cream/55 transition-colors hover:text-cream"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-12">
          <MaDivider dark />
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-[11px] uppercase tracking-[0.25em] text-cream/40 md:flex-row">
          <p>© {AUTHOR.year} {AUTHOR.name}</p>
          <p className="font-jp normal-case tracking-normal text-sm text-cream/50">
            間 — the interval between things
          </p>
        </div>
      </div>
    </footer>
  );
}
