import type { TradeoffItem } from "@/types/evoq";

export function TradeoffList({ tradeoffs }: { tradeoffs: TradeoffItem[] }) {
  return (
    <section className="panel p-7">
      <p className="eyebrow">Tradeoffs</p>
      <h2 className="mt-3 text-2xl font-semibold text-slate-900">
        Tradeoffs to plan for
      </h2>

      <div className="mt-8 grid gap-4">
        {tradeoffs.map((tradeoff) => (
          <article key={tradeoff.axis} className="soft-panel p-5">
            <div className="grid gap-4 lg:grid-cols-[0.8fr_1fr_1fr]">
              <div>
                <p className="scientific-label">Axis</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {tradeoff.axis}
                </h3>
              </div>
              <div>
                <p className="scientific-label">Upside</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {tradeoff.upside}
                </p>
              </div>
              <div>
                <p className="scientific-label">Downside</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {tradeoff.downside}
                </p>
                <p className="mt-3 text-sm leading-7 text-teal-800">
                  Mitigation: {tradeoff.mitigation}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
