import type { DetectorSpecies } from "@/types/evoq";

export function SpeciesCard({ species }: { species: DetectorSpecies }) {
  const topBadge = species.modality ?? species.material;
  const signatureLabel = species.density ? "Density" : "Signature";
  const signatureValue = species.density ?? species.signature;
  const operatingLabel = species.modality ? "Taxonomy Role" : "Operating Window";

  return (
    <article className="soft-panel h-full p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="scientific-label">Species</p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            {species.name}
          </h3>
        </div>
        <span className="metric-chip">{topBadge}</span>
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-300/80">{species.role}</p>

      <dl className="mt-6 grid gap-4 text-sm text-slate-300/78">
        <div>
          <dt className="scientific-label">{signatureLabel}</dt>
          <dd className="mt-2">{signatureValue}</dd>
        </div>
        <div>
          <dt className="scientific-label">{operatingLabel}</dt>
          <dd className="mt-2">{species.operating_window}</dd>
        </div>
        <div>
          <dt className="scientific-label">Advantage</dt>
          <dd className="mt-2">{species.advantage}</dd>
        </div>
      </dl>
    </article>
  );
}
