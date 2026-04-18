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
        <p className="eyebrow">Generate Concept</p>
        <h1 className="section-title max-w-4xl">
          Submit a research brief and let EVOQ-ν assemble the detector species,
          morph modes, and lifecycle choreography.
        </h1>
        <p className="max-w-3xl text-base leading-8 text-slate-300/78">
          Your form posts to a private server endpoint, which forwards the
          request to the configured inference URL. If that endpoint is not
          available, the interface still remains usable with a local fallback.
        </p>
      </section>

      <InputForm />
    </div>
  );
}
