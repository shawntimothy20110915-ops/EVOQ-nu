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
      <p className="eyebrow">Scoreboard</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">
        Detector product profile
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {scoreLabels.map((label) => (
          <article key={label} className="soft-panel p-5">
            <p className="scientific-label">{label.replaceAll("_", " ")}</p>
            <p className="mt-4 font-display text-4xl text-white">
              {scores[label]}
            </p>
            <div className="mt-4 h-2 rounded-full bg-white/8">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-cyan-200 to-sky-500"
                style={{ width: `${scores[label]}%` }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
