import type { Metadata } from "next";
import { TeacherSummary } from "@/components/teacher/teacher-summary";

export const metadata: Metadata = {
  title: "Teacher",
  description: "Explain the novelty, architecture, and product story behind EVOQ-ν.",
};

export default function TeacherPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 lg:px-10 lg:py-20">
      <section className="space-y-5">
        <p className="eyebrow">Explainer</p>
        <h1 className="section-title max-w-4xl">
          How EVOQ-ν works
        </h1>
        <p className="max-w-3xl text-base leading-8 text-slate-600">
          What EVOQ-ν does, what each input means, and how to read a result.
        </p>
      </section>

      <TeacherSummary />
    </div>
  );
}
