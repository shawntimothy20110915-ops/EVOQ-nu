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
            <p className="eyebrow">Examples</p>
            <h2 className="section-title max-w-3xl">
              Example detector designs
            </h2>
            <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
              Fifty saved designs across energy ranges and detector media. Open one to see its layers, build plan and physics check.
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

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 lg:px-10">
        <aside className="panel flex flex-col justify-between gap-6 p-8">
          <div className="space-y-4">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title max-w-sm">
              New to neutrino detectors?
            </h2>
            <p className="text-sm leading-7 text-slate-600">
              The explainer page covers what EVOQ-ν does and what each design input means.
            </p>
          </div>

          <Link href="/teacher" className="button-primary w-fit">
            Read the explainer
            <ArrowRight className="size-4" />
          </Link>
        </aside>
      </section>
    </div>
  );
}
