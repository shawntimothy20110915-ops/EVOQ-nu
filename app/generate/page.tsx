import type { Metadata } from "next";
import { InputForm } from "@/components/forms/input-form";

export const metadata: Metadata = {
  title: "Generate",
  description: "Compose detector inputs and generate a living neutrino concept.",
};

export default function GeneratePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 lg:px-10 lg:py-20">
      <section className="space-y-5">
        <p className="eyebrow">New design</p>
        <h1 className="section-title max-w-4xl">
          Design a detector
        </h1>
        <p className="max-w-3xl text-base leading-8 text-slate-600">
          Choose the energy range, medium, budget and goal. EVOQ-ν drafts a concept and checks it against published event rates.
        </p>
      </section>

      <InputForm />
    </div>
  );
}
