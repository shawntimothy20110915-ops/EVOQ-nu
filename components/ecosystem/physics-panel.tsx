import {
  computeDetectorPhysics,
  formatCount,
  formatEnergy,
  formatMass,
} from "@/lib/physics";
import type { DetectorInput } from "@/types/evoq";

export function PhysicsPanel({ input }: { input: DetectorInput }) {
  const report = computeDetectorPhysics(input);
  const metrics: Array<{ label: string; value: string; hint: string }> = [
    {
      label: "Target mass",
      value: formatMass(report.target_mass_kt),
      hint: report.medium.reference,
    },
    report.supernova
      ? {
          label: "Events, supernova at 10 kpc",
          value: formatCount(report.supernova.events_at_10_kpc),
          hint: `${Math.round(report.supernova.chance_per_decade * 100)}% chance of a galactic supernova per decade`,
        }
      : {
          label: "Signal events / year",
          value: formatCount(report.signal_per_year),
          hint: `Efficiency ${Math.round(report.efficiency * 100)}%`,
        },
    {
      label: "Background / year",
      value: formatCount(report.background_per_year),
      hint: "From the background regime and goal",
    },
    {
      label: "Significance after 5 yr",
      value: `${formatCount(report.significance_5yr)}σ`,
      hint: "S / √(S + B)",
    },
    {
      label: "Cherenkov angle",
      value: `${report.cherenkov.angle_deg.toFixed(1)}°`,
      hint: `cos θ = 1/n, n = ${report.medium.refractive_index}`,
    },
    {
      label: "Photons / cm",
      value: formatCount(report.cherenkov.photons_per_cm),
      hint: "Frank–Tamm, 300–600 nm",
    },
    {
      label: "Muon threshold",
      value: `${report.cherenkov.muon_threshold_mev.toFixed(1)} MeV`,
      hint: `Electron ${report.cherenkov.electron_threshold_mev.toFixed(3)} MeV`,
    },
    {
      label: "Light travels",
      value: `${report.medium.attenuation_m} m`,
      hint: report.medium.scintillation_per_mev
        ? `${formatCount(report.medium.scintillation_per_mev)} scintillation photons/MeV`
        : "Cherenkov light only",
    },
  ];

  return (
    <section className="panel p-7">
      <p className="eyebrow">Physics Check</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">
        {report.verdict}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300/78">
        {report.source.label} via {report.source.channel}, typical energy{" "}
        {formatEnergy(report.source.typical_energy_mev)}, in{" "}
        {report.medium.label.toLowerCase()}. Rates come from published
        experiments, scaled by target mass.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="soft-panel p-5">
            <p className="scientific-label">{metric.label}</p>
            <p className="mt-3 font-display text-3xl text-white">
              {metric.value}
            </p>
            <p className="mt-2 text-xs leading-6 text-slate-300/70">
              {metric.hint}
            </p>
          </article>
        ))}
      </div>

      <ul className="mt-6 space-y-2 text-sm leading-7 text-cyan-100/82">
        {report.notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-6 text-slate-400">
        Source: {report.source.reference}. Estimates for comparing designs,
        not a full detector simulation.
      </p>
    </section>
  );
}
