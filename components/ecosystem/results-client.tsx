"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ResultsComposer } from "@/components/ecosystem/results-composer";
import { loadGeneratedDesign } from "@/lib/storage";
import type { DetectorEcosystem } from "@/types/evoq";

const emptySubscribe = () => () => undefined;

export function ResultsClient({
  designId,
  initialDesign,
}: {
  designId: string;
  initialDesign: DetectorEcosystem | null;
}) {
  const storedDesign = useSyncExternalStore(
    emptySubscribe,
    () => loadGeneratedDesign(designId),
    () => initialDesign,
  );
  const design = storedDesign ?? initialDesign;

  if (!design) {
    return (
      <div className="panel flex flex-col items-start gap-5 p-10">
        <p className="eyebrow">Result unavailable</p>
        <h1 className="section-title max-w-2xl">
          This ecosystem is not in local storage or the seeded explorer library.
        </h1>
        <p className="max-w-2xl text-base leading-8 text-slate-300/78">
          Generate a new design or open one of the bundled examples to inspect
          the full results experience.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/generate" className="button-primary">
            Generate a design
          </Link>
          <Link href="/explorer" className="button-secondary">
            Open explorer
          </Link>
        </div>
      </div>
    );
  }

  return <ResultsComposer design={design} />;
}
