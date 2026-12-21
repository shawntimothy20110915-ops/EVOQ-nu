"use client";

import { motion } from "framer-motion";
import { EcosystemDiagram } from "@/components/ecosystem/ecosystem-diagram";
import { PhysicsPanel } from "@/components/ecosystem/physics-panel";
import { LifecycleTimeline } from "@/components/ecosystem/lifecycle-timeline";
import { ScoreBadges } from "@/components/ecosystem/score-badges";
import { SpeciesCard } from "@/components/ecosystem/species-card";
import { TradeoffList } from "@/components/ecosystem/tradeoff-list";
import {
  formatBackgroundLabel,
  formatBudgetLabel,
  formatEnergyBandLabel,
  formatMediumLabel,
  formatPhysicsGoalLabel,
  getNoveltyDescriptor,
} from "@/lib/constants";
import type { DetectorEcosystem } from "@/types/evoq";

export function ResultsComposer({ design }: { design: DetectorEcosystem }) {
  return (
    <div className="space-y-8">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="panel overflow-hidden p-8 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">Your design</p>
              <span className="metric-chip">{design.meta.source}</span>
            </div>
            <h1 className="section-title max-w-4xl">{design.title}</h1>
            <p className="max-w-3xl text-base leading-8 text-slate-600">
              {design.summary}
            </p>
            <p className="max-w-3xl text-sm leading-7 text-teal-800">
              {design.thesis}
            </p>
          </div>

          <div className="soft-panel space-y-4 p-6">
            <p className="scientific-label">Input Echo</p>
            <div className="flex flex-wrap gap-3">
              <span className="metric-chip">
                {formatEnergyBandLabel(design.input.energy_band)}
              </span>
              <span className="metric-chip">
                {formatPhysicsGoalLabel(design.input.physics_goal)}
              </span>
              <span className="metric-chip">
                {formatMediumLabel(design.input.medium)}
              </span>
              <span className="metric-chip">
                {formatBudgetLabel(design.input.budget)}
              </span>
              <span className="metric-chip">
                {formatBackgroundLabel(design.input.background)}
              </span>
              <span className="metric-chip">
                novelty {design.input.novelty_priority}/100 ·{" "}
                {getNoveltyDescriptor(design.input.novelty_priority)}
              </span>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              Generated{" "}
              {new Date(design.meta.generated_at).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              {design.meta.fallback_reason
                ? " by the built-in generator (learned model offline)."
                : "."}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
        className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]"
      >
        <EcosystemDiagram design={design} />
        <ScoreBadges scores={design.scores} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
      >
        <PhysicsPanel input={design.input} />
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
        className="space-y-6"
      >
        <div className="space-y-3">
          <p className="eyebrow">Species</p>
          <h2 className="section-title">Detector layers</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {design.species.map((species) => (
            <SpeciesCard key={species.name} species={species} />
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
        className="panel p-7"
      >
        <p className="eyebrow">Operating modes</p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-900">
          How the detector can be reconfigured
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {design.morph_modes.map((mode) => (
            <article key={mode.name} className="soft-panel p-5">
              <p className="scientific-label">Mode</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900">
                {mode.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {mode.description}
              </p>
              <p className="mt-4 text-sm leading-7 text-teal-800">
                Instrument shift: {mode.instrument_shift}
              </p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 }}
        className="grid gap-8 xl:grid-cols-[1fr_1fr]"
      >
        <LifecycleTimeline lifecyclePlan={design.lifecycle_plan} />
        <TradeoffList tradeoffs={design.tradeoffs} />
      </motion.div>
    </div>
  );
}
