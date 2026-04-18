import type { Metadata } from "next";
import { DesignLibraryCard } from "@/components/explorer/design-library-card";
import { getDesignLibrary } from "@/lib/designs";

export const metadata: Metadata = {
  title: "Explorer",
  description: "Browse seeded EVOQ-ν detector ecosystems from local data.",
};

export default function ExplorerPage() {
  const designs = getDesignLibrary();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 lg:px-10 lg:py-20">
      <section className="space-y-5">
        <p className="eyebrow">Explorer</p>
        <h1 className="section-title max-w-4xl">
          A curated library of premium detector concepts for review, teaching,
          and design comparison.
        </h1>
        <p className="max-w-3xl text-base leading-8 text-slate-300/78">
          These seeded ecosystems come from <code>data/designs.json</code> and
          keep the product useful for exploration before you generate a fresh
          concept.
        </p>
      </section>

      <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {designs.map((design) => (
          <DesignLibraryCard key={design.id} design={design} />
        ))}
      </section>
    </div>
  );
}
