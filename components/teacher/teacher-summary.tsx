import { teacherSections } from "@/lib/constants";

export function TeacherSummary() {
  return (
    <div className="grid gap-6">
      {teacherSections.map((section) => (
        <section key={section.title} className="panel p-8 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[0.4fr_1fr]">
            <div className="space-y-3">
              <p className="eyebrow">{section.eyebrow}</p>
              <h2 className="section-title text-[clamp(2rem,3vw,3rem)]">
                {section.title}
              </h2>
            </div>

            <div className="grid gap-4">
              {section.points.map((point) => (
                <article key={point.title} className="soft-panel p-5">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {point.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
