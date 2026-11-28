"use client";

import { useEffect, useState } from "react";
import { Github } from "lucide-react";
import { AUTHOR, GITHUB_URL } from "@/lib/gallery-data";

const LINKS = [
  { href: "#concept", label: "Concept" },
  { href: "#materials", label: "Materials" },
  { href: "#programme", label: "Programme" },
  { href: "#references", label: "References" },
  { href: "#drawings", label: "Drawings" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md border-b hairline"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8"
      >
        <a
          href="#top"
          className="group flex items-baseline gap-2"
          aria-label="Gallery Ma — back to top"
        >
          <span className="font-display text-xl md:text-2xl font-medium tracking-wide">
            Gallery Ma
          </span>
          <span className="font-jp text-lg md:text-xl text-brick leading-none transition-transform duration-500 group-hover:rotate-6">
            間
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[13px] tracking-wide text-ink-soft hover:text-brick transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-[11px] tracking-widest text-taupe uppercase">
            {AUTHOR.name}
          </span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="View source code on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border hairline text-ink-soft hover:text-cream hover:bg-ink transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </nav>

      {/* mobile links */}
      <div className="md:hidden border-t hairline bg-cream/90 backdrop-blur-md">
        <ul className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-5 py-2.5 text-[12px] text-ink-soft">
          {LINKS.map((l) => (
            <li key={l.href} className="shrink-0">
              <a href={l.href} className="hover:text-brick transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
