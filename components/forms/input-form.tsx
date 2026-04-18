"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  backgroundOptions,
  budgetOptions,
  defaultDetectorInput,
  energyBandOptions,
  formatBackgroundLabel,
  formatBudgetLabel,
  formatEnergyBandLabel,
  formatMediumLabel,
  formatPhysicsGoalLabel,
  getNoveltyDescriptor,
  mediumOptions,
  physicsGoalOptions,
} from "@/lib/constants";
import { saveGeneratedDesign } from "@/lib/storage";
import type { DetectorEcosystem, DetectorInput } from "@/types/evoq";

export function InputForm() {
  const router = useRouter();
  const [formState, setFormState] =
    useState<DetectorInput>(defaultDetectorInput);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (redirectTimer.current) {
        clearTimeout(redirectTimer.current);
      }
    },
    [],
  );

  function updateField<Key extends keyof DetectorInput>(
    key: Key,
    value: DetectorInput[Key],
  ) {
    setFormState((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error ?? "Generation request failed.");
      }

      const design = (await response.json()) as DetectorEcosystem;
      saveGeneratedDesign(design);

      setStatus("success");

      redirectTimer.current = setTimeout(() => {
        startTransition(() => {
          router.push(`/results/${design.id}`);
        });
      }, 700);
    } catch (submitError) {
      if (redirectTimer.current) {
        clearTimeout(redirectTimer.current);
        redirectTimer.current = null;
      }
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to generate a detector ecosystem right now.",
      );
      setStatus("error");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onSubmit={handleSubmit}
        className="panel space-y-6 p-8 sm:p-10"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field-surface p-4">
            <span className="scientific-label">Energy Band</span>
            <select
              className="input-control mt-3 px-4 py-3"
              value={formState.energy_band}
              onChange={(event) =>
                updateField(
                  "energy_band",
                  event.target.value as DetectorInput["energy_band"],
                )
              }
            >
              {energyBandOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field-surface p-4">
            <span className="scientific-label">Medium</span>
            <select
              className="input-control mt-3 px-4 py-3"
              value={formState.medium}
              onChange={(event) =>
                updateField("medium", event.target.value as DetectorInput["medium"])
              }
            >
              {mediumOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field-surface p-4">
            <span className="scientific-label">Budget</span>
            <select
              className="input-control mt-3 px-4 py-3"
              value={formState.budget}
              onChange={(event) =>
                updateField("budget", event.target.value as DetectorInput["budget"])
              }
            >
              {budgetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field-surface p-4">
            <span className="scientific-label">Background Regime</span>
            <select
              className="input-control mt-3 px-4 py-3"
              value={formState.background}
              onChange={(event) =>
                updateField(
                  "background",
                  event.target.value as DetectorInput["background"],
                )
              }
            >
              {backgroundOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="field-surface block p-4">
          <span className="scientific-label">Physics Goal</span>
          <select
            className="input-control mt-3 px-4 py-3"
            value={formState.physics_goal}
            onChange={(event) =>
              updateField(
                "physics_goal",
                event.target.value as DetectorInput["physics_goal"],
              )
            }
          >
            {physicsGoalOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="field-surface block p-4">
          <span className="scientific-label">Novelty Priority</span>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="metric-chip">{formState.novelty_priority}/100</span>
              <span className="text-sm text-cyan-100/82">
                {getNoveltyDescriptor(formState.novelty_priority)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={formState.novelty_priority}
              onChange={(event) =>
                updateField("novelty_priority", Number(event.target.value))
              }
              className="w-full accent-cyan-300"
            />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>0</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>
          </div>
        </label>

        {status === "loading" ? (
          <div className="rounded-2xl border border-cyan-300/30 bg-cyan-300/8 px-4 py-3 text-sm text-cyan-50">
            Generating ecosystem through the private analysis layer. The
            result is being prepared for the next view now.
          </div>
        ) : null}

        {status === "success" ? (
          <div className="rounded-2xl border border-emerald-300/30 bg-emerald-300/8 px-4 py-3 text-sm text-emerald-50">
            Ecosystem received successfully. Opening the results view now.
          </div>
        ) : null}

        {error ? (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-400/8 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-7 text-slate-400">
            Requests are routed through a private server endpoint so sensitive
            infrastructure details stay out of the browser.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="button-primary cursor-pointer justify-center disabled:cursor-not-allowed disabled:opacity-65"
          >
            {status === "loading"
              ? "Generating ecosystem..."
              : status === "success"
                ? "Ecosystem ready"
                : "Generate ecosystem"}
          </button>
        </div>
      </motion.form>

      <motion.aside
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
        className="panel flex flex-col gap-6 p-8"
      >
        <div className="space-y-3">
          <p className="eyebrow">Research Brief Preview</p>
          <h2 className="section-title text-[clamp(2.2rem,4vw,3.4rem)]">
            {formatMediumLabel(formState.medium)} lattice tuned for{" "}
            {formatPhysicsGoalLabel(formState.physics_goal)}
          </h2>
          <p className="text-sm leading-7 text-slate-300/78">
            The selected brief biases the returned ecosystem toward{" "}
            <span className="text-white">
              {formatEnergyBandLabel(formState.energy_band)}
            </span>{" "}
            sensing, a{" "}
            <span className="text-white">
              {formatBudgetLabel(formState.budget)}
            </span>{" "}
            deployment posture, and a novelty pressure of{" "}
            <span className="text-white">{formState.novelty_priority}/100</span>.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <PreviewCard
            label="Detector climate"
            value={`${formatBackgroundLabel(formState.background)} background`}
          />
          <PreviewCard
            label="Medium stack"
            value={formatMediumLabel(formState.medium)}
          />
          <PreviewCard
            label="Signal emphasis"
            value={formatEnergyBandLabel(formState.energy_band)}
          />
          <PreviewCard
            label="Innovation stance"
            value={getNoveltyDescriptor(formState.novelty_priority)}
          />
        </div>

        <div className="soft-panel space-y-3 p-5">
          <p className="scientific-label">Expected output sections</p>
          <ul className="space-y-2 text-sm text-slate-300/80">
            <li>Title and summary narrative</li>
            <li>Subsystem species cards</li>
            <li>Morph modes and lifecycle roadmap</li>
            <li>Scoreboard plus explicit tradeoffs</li>
          </ul>
        </div>
      </motion.aside>
    </div>
  );
}

function PreviewCard({ label, value }: { label: string; value: string }) {
  return (
    <article className="soft-panel p-5">
      <p className="scientific-label">{label}</p>
      <p className="mt-3 text-lg font-semibold capitalize text-white">{value}</p>
    </article>
  );
}
