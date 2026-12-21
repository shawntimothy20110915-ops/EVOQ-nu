"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    label: "1. Describe",
    text: "Pick an energy range, detector medium, budget and science goal.",
  },
  {
    label: "2. Generate",
    text: "EVOQ-ν drafts the detector layers, operating modes and build plan.",
  },
  {
    label: "3. Check the physics",
    text: "Event rates, background, time to a 5σ result and Cherenkov optics, from published experiments.",
  },
];

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="space-y-7 self-center"
      >
        <p className="eyebrow">Neutrino detector design</p>
        <h1 className="text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-slate-900">
          Sketch a neutrino detector in a minute. See if physics agrees.
        </h1>
        <p className="max-w-xl text-lg leading-8 text-slate-600">
          EVOQ-ν turns a short design brief into a detector concept, then
          estimates how many neutrinos it would actually see and how long it
          would take to reach a discovery.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/generate" className="button-primary">
            Design a detector
            <ArrowRight className="size-4" />
          </Link>
          <Link href="/explorer" className="button-secondary">
            Browse examples
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
        className="panel p-7"
      >
        <p className="scientific-label">How it works</p>
        <ol className="mt-5 space-y-4">
          {steps.map((step) => (
            <li key={step.label} className="soft-panel p-5">
              <p className="font-semibold text-slate-900">{step.label}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
