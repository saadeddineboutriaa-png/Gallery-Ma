import { SiteNav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Concept } from "@/components/site/concept";
import { Materials } from "@/components/site/materials";
import { Programme } from "@/components/site/programme";
import { References } from "@/components/site/references";
import { Drawings } from "@/components/site/drawings";
import { SiteFooter } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <Concept />
        <Materials />
        <Programme />
        <References />
        <Drawings />
      </main>
      <SiteFooter />
    </div>
  );
}
