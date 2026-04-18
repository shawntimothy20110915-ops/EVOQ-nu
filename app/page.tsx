import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/marketing/hero";
import { DesignLibraryCard } from "@/components/explorer/design-library-card";
import { getDesignLibrary } from "@/lib/designs";

export default function HomePage() {
  const highlightedDesigns = getDesignLibrary().slice(0, 3);

  return (
    <div className="space-y-24 pb-24">
      <Hero />

          <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="eyebrow">Seeded Design Library</p>
            <h2 className="section-title max-w-3xl">
              Explore curated detector ecosystems before you generate your own
              concept.
            </h2>
            <p className="max-w-2xl text-sm text-slate-300/78 sm:text-base">
              These examples show how EVOQ-ν presents detector species, morph
              modes, lifecycle plans, and performance tradeoffs in a polished
              scientific format.
            </p>
          </div>

          <Link href="/explorer" className="button-secondary">
            Browse explorer
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {highlightedDesigns.map((design) => (
            <DesignLibraryCard key={design.id} design={design} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <div className="panel p-8 sm:p-10">
          <p className="eyebrow">Pipeline</p>
          <h2 className="section-title mt-3 max-w-2xl">
            Private intake, polished analysis, cinematic results.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <article className="soft-panel space-y-3 p-5">
              <span className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">
                Step 01
              </span>
              <h3 className="text-lg font-semibold text-white">
                Shape the brief
              </h3>
              <p className="text-sm text-slate-300/78">
                Choose energy band, detector medium, budget ceiling, and the
                desired novelty posture.
              </p>
            </article>
            <article className="soft-panel space-y-3 p-5">
              <span className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">
                Step 02
              </span>
              <h3 className="text-lg font-semibold text-white">
                Submit securely
              </h3>
              <p className="text-sm text-slate-300/78">
                The request is handled on the server so sensitive integration
                details stay out of the browser.
              </p>
            </article>
            <article className="soft-panel space-y-3 p-5">
              <span className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">
                Step 03
              </span>
              <h3 className="text-lg font-semibold text-white">
                Review the ecosystem
              </h3>
              <p className="text-sm text-slate-300/78">
                Review architecture species, build sequencing, score bands, and
                deliberate tradeoffs in a single product surface.
              </p>
            </article>
          </div>
        </div>

        <aside className="panel flex flex-col justify-between gap-6 p-8">
          <div className="space-y-4">
            <p className="eyebrow">Teacher Mode</p>
            <h2 className="section-title max-w-sm">
              Need the science-story version first?
            </h2>
            <p className="text-sm leading-7 text-slate-300/78">
              The teacher page explains what EVOQ-ν is, why the detector
              ecosystem framing is novel, and how the platform turns structured
              briefs into a refined research interface.
            </p>
          </div>

          <Link href="/teacher" className="button-primary w-fit">
            Open teacher page
            <ArrowRight className="size-4" />
          </Link>
        </aside>
      </section>
    </div>
  );
}
