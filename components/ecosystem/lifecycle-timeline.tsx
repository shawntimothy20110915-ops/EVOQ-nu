import type { LifecycleStage } from "@/types/evoq";

export function LifecycleTimeline({
  lifecyclePlan,
}: {
  lifecyclePlan: LifecycleStage[];
}) {
  return (
    <section className="panel p-7">
      <p className="eyebrow">Lifecycle Plan</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">
        Sequenced deployment logic
      </h2>

      <div className="mt-8 space-y-4">
        {lifecyclePlan.map((stage, index) => (
          <article key={stage.phase} className="soft-panel p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex size-10 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 font-mono text-xs text-cyan-100">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="space-y-2">
                  <p className="scientific-label">{stage.horizon}</p>
                  <h3 className="text-lg font-semibold text-white">
                    {stage.phase}
                  </h3>
                  <p className="text-sm leading-7 text-slate-300/78">
                    {stage.objective}
                  </p>
                </div>
              </div>
              <p className="max-w-sm text-sm leading-7 text-slate-400">
                {stage.deliverable}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
