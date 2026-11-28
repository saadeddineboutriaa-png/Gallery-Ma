"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Fade-and-rise scroll reveal used across the site. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Section overline: 01 · CONCEPT */
export function SectionOverline({
  index,
  label,
  dark = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`spaced-caps text-[11px] md:text-xs font-medium ${
        dark ? "text-[#c9876f]" : "text-brick"
      }`}
    >
      {index} · {label}
    </p>
  );
}

/**
 * The "interval" divider — a hairline with a single vertical stroke at its
 * centre: the ma (間) between two full blocks.
 */
export function MaDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center justify-center py-2" aria-hidden="true">
      <div
        className={`h-px w-24 md:w-40 ${dark ? "bg-[#f7f4ef]/20" : "bg-hairline"}`}
      />
      <div
        className={`mx-6 h-8 w-px ${dark ? "bg-[#f7f4ef]/30" : "bg-brick/50"}`}
      />
      <div
        className={`h-px w-24 md:w-40 ${dark ? "bg-[#f7f4ef]/20" : "bg-hairline"}`}
      />
    </div>
  );
}
