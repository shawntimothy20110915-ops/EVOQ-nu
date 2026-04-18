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
        <p className="eyebrow">Teacher</p>
        <h1 className="section-title max-w-4xl">
          Why a living detector ecosystem is a compelling way to present
          frontier neutrino design.
        </h1>
        <p className="max-w-3xl text-base leading-8 text-slate-300/78">
          This page is for collaborators, reviewers, and curious visitors who
          need the reasoning layer before they dive into generated outputs.
        </p>
      </section>

      <TeacherSummary />
    </div>
  );
}
