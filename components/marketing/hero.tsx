"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { landingMetrics } from "@/lib/constants";

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-18">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="panel relative overflow-hidden p-8 sm:p-10 lg:p-12"
      >
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(114,230,255,0.18),transparent_62%)]" />

        <div className="relative space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2">
            <Sparkles className="size-4 text-cyan-200" />
            <span className="scientific-label text-cyan-100/80">
              Living detector architecture
            </span>
          </div>

          <div className="space-y-5">
            <h1 className="section-title max-w-4xl text-[clamp(3rem,7vw,5.6rem)]">
              Design neutrino observatories as evolving scientific systems.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300/82 sm:text-lg">
              EVOQ-ν turns detector planning into a cinematic product surface:
              structured inputs go in, a private analysis layer returns a
              premium ecosystem with subsystem species, lifecycle phases, and
              quantified tradeoffs.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/generate" className="button-primary">
              Launch generator
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/explorer" className="button-secondary">
              Inspect examples
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-5">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="panel overflow-hidden p-7"
        >
          <div className="flex items-center justify-between">
            <p className="eyebrow">System Flow</p>
            <span className="metric-chip">private</span>
          </div>

          <div className="mt-8 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3 text-center text-sm text-slate-200">
            <div className="soft-panel px-3 py-5">
              <p className="scientific-label">Brief</p>
              <p className="mt-2 font-semibold">Structured</p>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />
            <div className="soft-panel px-3 py-5">
              <p className="scientific-label">Analysis</p>
              <p className="mt-2 font-semibold">Private</p>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />
            <div className="soft-panel px-3 py-5">
              <p className="scientific-label">Output</p>
              <p className="mt-2 font-semibold">Concept</p>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-3">
          {landingMetrics.map((metric, index) => (
            <motion.article
              key={metric.label}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: 0.16 + index * 0.08,
              }}
              className="soft-panel p-6"
            >
              <p className="scientific-label">{metric.label}</p>
              <p className="mt-4 font-display text-4xl text-white">
                {metric.value}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300/74">
                {metric.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
