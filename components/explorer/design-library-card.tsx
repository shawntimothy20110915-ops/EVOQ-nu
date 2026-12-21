import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  formatEnergyBandLabel,
  formatMediumLabel,
} from "@/lib/constants";
import type { DetectorEcosystem } from "@/types/evoq";

export function DesignLibraryCard({
  design,
}: {
  design: DetectorEcosystem;
}) {
  return (
    <article className="panel flex h-full flex-col justify-between p-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="metric-chip">
            {formatMediumLabel(design.input.medium)}
          </span>
          <span className="metric-chip">
            {formatEnergyBandLabel(design.input.energy_band)}
          </span>
        </div>
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
            {design.title}
          </h3>
          <p className="text-sm leading-7 text-slate-600">{design.summary}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="text-sm text-slate-500">
          {design.species.length} species · {design.morph_modes.length} modes
        </div>
        <Link href={`/results/${design.id}`} className="button-secondary">
          Open
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
