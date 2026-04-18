import {
  formatMediumLabel,
  formatPhysicsGoalLabel,
} from "@/lib/constants";
import type { DetectorEcosystem } from "@/types/evoq";

export function EcosystemDiagram({ design }: { design: DetectorEcosystem }) {
  return (
    <section className="panel p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Ecosystem Diagram</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">
            Species constellation
          </h2>
        </div>
        <span className="metric-chip">{formatMediumLabel(design.input.medium)}</span>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <div className="space-y-4">
          {design.species.slice(0, 2).map((species) => (
            <article key={species.name} className="soft-panel p-4">
              <p className="scientific-label">{species.material}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {species.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300/75">
                {species.signature}
              </p>
            </article>
          ))}
        </div>

        <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-cyan-300/22 bg-[radial-gradient(circle_at_center,rgba(114,230,255,0.2),rgba(4,8,22,0.35)_55%,transparent_70%)]">
          <div className="absolute inset-4 rounded-full border border-white/10" />
          <div className="absolute inset-10 rounded-full border border-cyan-300/14" />
          <div className="soft-panel flex size-30 flex-col items-center justify-center rounded-full text-center">
            <p className="scientific-label">Core mission</p>
            <p className="mt-3 px-4 text-lg font-semibold text-white">
              {formatPhysicsGoalLabel(design.input.physics_goal)}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {design.species.slice(2).map((species) => (
            <article key={species.name} className="soft-panel p-4">
              <p className="scientific-label">{species.operating_window}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {species.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300/75">
                {species.advantage}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
