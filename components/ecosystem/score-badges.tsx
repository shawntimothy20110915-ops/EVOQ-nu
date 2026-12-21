import type { ScoreProfile } from "@/types/evoq";

const scoreLabels: Array<keyof ScoreProfile> = [
  "sensitivity",
  "buildability",
  "cost_efficiency",
  "novelty",
  "resilience",
];

export function ScoreBadges({ scores }: { scores: ScoreProfile }) {
  return (
    <section className="panel p-7">
      <p className="eyebrow">Scores</p>
      <h2 className="mt-3 text-2xl font-semibold text-slate-900">
        Design scores
      </h2>

      <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {scoreLabels.map((label) => (
          <article key={label} className="soft-panel p-5">
            <p className="scientific-label">{label.replaceAll("_", " ")}</p>
            <p className="mt-4 font-display text-4xl text-slate-900">
              {scores[label]}
            </p>
            <div className="mt-4 h-2 rounded-full bg-stone-200">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-teal-400 to-teal-700"
                style={{ width: `${scores[label]}%` }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
