"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PROGRAMME_MEZZANINE, PROGRAMME_RDC } from "@/lib/gallery-data";
import { MaDivider, Reveal, SectionOverline } from "./reveal";

function ProgrammeTable({
  rows,
  caption,
}: {
  rows: typeof PROGRAMME_RDC;
  caption: string;
}) {
  return (
    <div className="border hairline bg-[#FCFAF6]">
      <p className="border-b hairline px-5 py-3.5 font-jp text-sm text-brick">
        {caption}
      </p>
      <div className="overflow-x-auto">
        <Table className="min-w-[720px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent border-hairline">
              <TableHead className="w-[150px] whitespace-nowrap text-[11px] uppercase tracking-widest text-taupe">
                Space
              </TableHead>
              <TableHead className="w-[70px] whitespace-nowrap text-[11px] uppercase tracking-widest text-taupe">
                Share
              </TableHead>
              <TableHead className="w-[90px] whitespace-nowrap text-[11px] uppercase tracking-widest text-taupe">
                Area m²
              </TableHead>
              <TableHead className="whitespace-nowrap text-[11px] uppercase tracking-widest text-taupe">
                Function
              </TableHead>
              <TableHead className="w-[280px] whitespace-nowrap text-[11px] uppercase tracking-widest text-taupe">
                Equipment
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.space} className="border-hairline align-top">
                <TableCell className="font-display text-lg text-ink pt-4">
                  {r.space}
                </TableCell>
                <TableCell className="text-sm text-taupe whitespace-nowrap pt-4">
                  {r.share}
                </TableCell>
                <TableCell className="text-sm font-medium text-brick whitespace-nowrap pt-4">
                  {r.area}
                </TableCell>
                <TableCell className="text-sm leading-relaxed text-ink-soft whitespace-normal pt-4">
                  {r.function}
                </TableCell>
                <TableCell className="text-sm leading-relaxed text-taupe whitespace-normal pt-4">
                  {r.equipment}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function Programme() {
  return (
    <section id="programme" className="scroll-mt-24" aria-label="Functional programme">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-20 md:py-28">
        <Reveal>
          <SectionOverline index="03" label="Functional programme" />
          <h2 className="mt-4 font-display font-light text-4xl md:text-6xl leading-tight text-ink">
            Eleven rooms, one sequence
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] md:text-base leading-relaxed text-ink-soft">
            The ground floor unfolds the full public journey — from reception to
            terrace — while the mezzanine keeps a quieter, contemplative
            relationship with the double-height hall below.
          </p>
        </Reveal>

        {/* area summary */}
        <div className="mt-12 grid gap-px overflow-hidden border hairline bg-hairline sm:grid-cols-3">
          <Reveal className="h-full" y={16}>
            <div className="flex h-full items-baseline gap-4 bg-cream px-6 py-6">
              <span className="font-display text-4xl md:text-5xl text-ink">
                290
              </span>
              <div>
                <p className="text-sm text-ink-soft">m² — ground floor</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-widest text-taupe">
                  9 programme spaces
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full" y={16}>
            <div className="flex h-full items-baseline gap-4 bg-cream px-6 py-6">
              <span className="font-display text-4xl md:text-5xl text-ink">
                94
              </span>
              <div>
                <p className="text-sm text-ink-soft">m² — mezzanine</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-widest text-taupe">
                  2 programme spaces
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.16} className="h-full" y={16}>
            <div className="flex h-full items-baseline gap-4 bg-cream px-6 py-6">
              <span className="font-jp text-4xl md:text-5xl text-brick">
                間
              </span>
              <div>
                <p className="text-sm text-ink-soft">384 m² in dialogue</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-widest text-taupe">
                  Solid &amp; void, floor by floor
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 space-y-10">
          <Reveal y={20}>
            <ProgrammeTable rows={PROGRAMME_RDC} caption="間 RDC — ground floor · 290 m²" />
          </Reveal>
          <Reveal y={20}>
            <ProgrammeTable
              rows={PROGRAMME_MEZZANINE}
              caption="間 Mezzanine · 94 m²"
            />
          </Reveal>
        </div>
      </div>

      <MaDivider />
    </section>
  );
}
