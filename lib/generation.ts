import taxonomyData from "@/data/species_taxonomy.json";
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
  formatTitleToken,
  getNoveltyDescriptor,
  mediumOptions,
  physicsGoalOptions,
} from "@/lib/constants";
import type {
  BackgroundRegime,
  BudgetBand,
  DetectorEcosystem,
  DetectorInput,
  DetectorSpecies,
  EnergyBand,
  LifecycleStage,
  MediumType,
  MorphMode,
  PhysicsGoal,
  RawDetectorDesign,
  RawDetectorLifeCycle,
  RawDetectorScores,
  RawDetectorSpecies,
  ScoreProfile,
  TradeoffItem,
} from "@/types/evoq";

const energyBandSet = new Set(energyBandOptions.map((option) => option.value));
const physicsGoalSet = new Set(
  physicsGoalOptions.map((option) => option.value),
);
const mediumSet = new Set(mediumOptions.map((option) => option.value));
const budgetSet = new Set(budgetOptions.map((option) => option.value));
const backgroundSet = new Set(backgroundOptions.map((option) => option.value));

const taxonomyByName = new Map(
  (taxonomyData as RawDetectorSpecies[])
    .filter((species) => typeof species.name === "string")
    .map((species) => [species.name, species]),
);

const lifecycleOrder: Array<{
  key: keyof RawDetectorLifeCycle;
  horizon: string;
}> = [
  { key: "birth", horizon: "Phase 01" },
  { key: "growth", horizon: "Phase 02" },
  { key: "adaptation", horizon: "Phase 03" },
  { key: "aging", horizon: "Phase 04" },
  { key: "reproduction", horizon: "Phase 05" },
];

type NormalizeOptions = {
  inferenceApiUrl?: string;
  fallbackReason?: string;
};

function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function clampNovelty(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function createDesignId(input: DetectorInput) {
  const stamp = new Date().toISOString().slice(11, 19).replaceAll(":", "");
  return `${slugify(input.medium)}-${slugify(input.physics_goal)}-${stamp}`;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseStringEnum<T extends string>(
  value: unknown,
  allowed: Set<T>,
  fallback: T,
) {
  return typeof value === "string" && allowed.has(value as T)
    ? (value as T)
    : fallback;
}

function toPercent(value: number, fallback: number) {
  if (!Number.isFinite(value)) {
    return fallback;
  }

  return value <= 1 ? clampScore(value * 100) : clampScore(value);
}

function normalizeRawScores(scores?: Partial<RawDetectorScores>): ScoreProfile {
  const overall = toPercent(scores?.overall ?? Number.NaN, 79);
  const feasibility = toPercent(scores?.feasibility ?? Number.NaN, overall);
  const novelty = toPercent(scores?.novelty ?? Number.NaN, overall);
  const resilience = toPercent(scores?.resilience ?? Number.NaN, overall);
  const diversity = toPercent(
    scores?.modality_diversity ?? Number.NaN,
    overall,
  );

  return {
    sensitivity: overall,
    buildability: feasibility,
    cost_efficiency: diversity,
    novelty,
    resilience,
  };
}

function normalizeRawSpecies(species: RawDetectorSpecies[] | undefined) {
  if (!Array.isArray(species) || species.length === 0) {
    return [] satisfies DetectorSpecies[];
  }

  return species
    .filter((entry) => typeof entry.name === "string")
    .map((entry) => {
      const taxonomy = taxonomyByName.get(entry.name);
      const merged = { ...taxonomy, ...entry };
      const modality = merged.modality
        ? formatTitleToken(merged.modality)
        : undefined;
      const density = merged.density
        ? formatTitleToken(merged.density)
        : undefined;
      const role = formatTitleToken(merged.role ?? "detector species");
      const description =
        merged.description ?? "Structured subsystem within the detector ecology.";

      return {
        name: merged.name,
        role,
        material: modality ?? "Mixed Sensor Layer",
        signature:
          density && modality
            ? `${density} ${modality} regime`
            : description,
        operating_window: role,
        advantage: description,
        modality,
        density,
      } satisfies DetectorSpecies;
    });
}

function normalizeRawMorphModes(morphModes: string[] | undefined) {
  if (!Array.isArray(morphModes) || morphModes.length === 0) {
    return [
      {
        name: "Survey Mode",
        description: "Balanced detection profile for broad ecosystem coverage.",
        instrument_shift: "Moderate trigger density and stable veto coupling.",
      },
    ] satisfies MorphMode[];
  }

  return morphModes.map((mode) => {
    const label = formatTitleToken(mode);
    return {
      name: label,
      description: `Detector posture optimized around ${label.toLowerCase()}.`,
      instrument_shift: `Reweights subsystem emphasis toward ${label.toLowerCase()} behavior.`,
    } satisfies MorphMode;
  });
}

function normalizeRawLifecycle(lifeCycle?: RawDetectorLifeCycle) {
  if (!lifeCycle || !isObject(lifeCycle)) {
    return [] satisfies LifecycleStage[];
  }

  return lifecycleOrder
    .filter(({ key }) => typeof lifeCycle[key] === "string")
    .map(({ key, horizon }) => ({
      phase: formatTitleToken(key),
      horizon,
      objective: lifeCycle[key] as string,
      deliverable: `Operational checkpoint for ${formatTitleToken(key).toLowerCase()} in the detector ecosystem.`,
    }));
}

function normalizeRawTradeoffs(tradeoffs?: string[]) {
  if (!Array.isArray(tradeoffs) || tradeoffs.length === 0) {
    return [] satisfies TradeoffItem[];
  }

  return tradeoffs.map((tradeoff, index) => ({
    axis: `Tradeoff ${String(index + 1).padStart(2, "0")}`,
    upside: tradeoff,
    downside:
      "Requires interpretation against engineering realism and deployment scope.",
    mitigation:
      "Pair the claim with the score profile and lifecycle sequencing.",
  }));
}

function normalizeRichSpecies(value: unknown, fallback: DetectorSpecies[]) {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const normalized = value
    .filter(isObject)
    .map((item, index) => ({
      name:
        typeof item.name === "string" ? item.name : fallback[index]?.name ?? "Species",
      role:
        typeof item.role === "string" ? item.role : fallback[index]?.role ?? "",
      material:
        typeof item.material === "string"
          ? item.material
          : fallback[index]?.material ?? "",
      signature:
        typeof item.signature === "string"
          ? item.signature
          : fallback[index]?.signature ?? "",
      operating_window:
        typeof item.operating_window === "string"
          ? item.operating_window
          : fallback[index]?.operating_window ?? "",
      advantage:
        typeof item.advantage === "string"
          ? item.advantage
          : fallback[index]?.advantage ?? "",
      modality:
        typeof item.modality === "string"
          ? item.modality
          : fallback[index]?.modality,
      density:
        typeof item.density === "string" ? item.density : fallback[index]?.density,
    }))
    .filter((item) => item.name && item.role);

  return normalized.length > 0 ? normalized : fallback;
}

function normalizeRichMorphModes(value: unknown, fallback: MorphMode[]) {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const normalized = value
    .filter(isObject)
    .map((item, index) => ({
      name:
        typeof item.name === "string" ? item.name : fallback[index]?.name ?? "Mode",
      description:
        typeof item.description === "string"
          ? item.description
          : fallback[index]?.description ?? "",
      instrument_shift:
        typeof item.instrument_shift === "string"
          ? item.instrument_shift
          : fallback[index]?.instrument_shift ?? "",
    }))
    .filter((item) => item.name && item.description);

  return normalized.length > 0 ? normalized : fallback;
}

function normalizeRichLifecycle(value: unknown, fallback: LifecycleStage[]) {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const normalized = value
    .filter(isObject)
    .map((item, index) => ({
      phase:
        typeof item.phase === "string"
          ? item.phase
          : fallback[index]?.phase ?? "Phase",
      horizon:
        typeof item.horizon === "string"
          ? item.horizon
          : fallback[index]?.horizon ?? "",
      objective:
        typeof item.objective === "string"
          ? item.objective
          : fallback[index]?.objective ?? "",
      deliverable:
        typeof item.deliverable === "string"
          ? item.deliverable
          : fallback[index]?.deliverable ?? "",
    }))
    .filter((item) => item.phase && item.objective);

  return normalized.length > 0 ? normalized : fallback;
}

function normalizeRichTradeoffs(value: unknown, fallback: TradeoffItem[]) {
  if (!Array.isArray(value)) {
    return fallback;
  }

  const normalized = value
    .filter(isObject)
    .map((item, index) => ({
      axis:
        typeof item.axis === "string"
          ? item.axis
          : fallback[index]?.axis ?? "Tradeoff",
      upside:
        typeof item.upside === "string"
          ? item.upside
          : fallback[index]?.upside ?? "",
      downside:
        typeof item.downside === "string"
          ? item.downside
          : fallback[index]?.downside ?? "",
      mitigation:
        typeof item.mitigation === "string"
          ? item.mitigation
          : fallback[index]?.mitigation ?? "",
    }))
    .filter((item) => item.axis && item.upside);

  return normalized.length > 0 ? normalized : fallback;
}

function normalizeRichScores(value: unknown, fallback: ScoreProfile): ScoreProfile {
  if (!isObject(value)) {
    return fallback;
  }

  const getScore = (key: keyof ScoreProfile) =>
    typeof value[key] === "number" ? clampScore(value[key] as number) : fallback[key];

  return {
    sensitivity: getScore("sensitivity"),
    buildability: getScore("buildability"),
    cost_efficiency: getScore("cost_efficiency"),
    novelty: getScore("novelty"),
    resilience: getScore("resilience"),
  };
}

function isRawSpecies(value: unknown): value is RawDetectorSpecies {
  return (
    isObject(value) &&
    typeof value.name === "string" &&
    typeof value.role === "string" &&
    typeof value.description === "string"
  );
}

function isRawDetectorDesign(value: unknown): value is Partial<RawDetectorDesign> {
  if (!isObject(value)) {
    return false;
  }

  if ("life_cycle" in value || "scores" in value) {
    return true;
  }

  return Array.isArray(value.species) && value.species.some(isRawSpecies);
}

function isRichDetectorDesign(value: unknown): value is Partial<DetectorEcosystem> {
  return (
    isObject(value) &&
    (Array.isArray(value.morph_modes) ||
      Array.isArray(value.lifecycle_plan) ||
      typeof value.thesis === "string")
  );
}

export function parseDetectorInput(payload: unknown): DetectorInput {
  if (!isObject(payload)) {
    throw new Error("Request body must be a JSON object.");
  }

  const noveltyValue =
    typeof payload.novelty_priority === "number"
      ? payload.novelty_priority
      : Number(payload.novelty_priority);

  return {
    energy_band: parseStringEnum<EnergyBand>(
      payload.energy_band,
      energyBandSet,
      defaultDetectorInput.energy_band,
    ),
    physics_goal: parseStringEnum<PhysicsGoal>(
      payload.physics_goal,
      physicsGoalSet,
      defaultDetectorInput.physics_goal,
    ),
    medium: parseStringEnum<MediumType>(
      payload.medium,
      mediumSet,
      defaultDetectorInput.medium,
    ),
    budget: parseStringEnum<BudgetBand>(
      payload.budget,
      budgetSet,
      defaultDetectorInput.budget,
    ),
    background: parseStringEnum<BackgroundRegime>(
      payload.background,
      backgroundSet,
      defaultDetectorInput.background,
    ),
    novelty_priority: Number.isFinite(noveltyValue)
      ? clampNovelty(noveltyValue)
      : defaultDetectorInput.novelty_priority,
  };
}

function buildScores(input: DetectorInput): ScoreProfile {
  const bandBonus = {
    MeV: 8,
    GeV: 14,
    "TeV-PeV": 19,
    EeV: 24,
  }[input.energy_band];

  const buildabilityBase = {
    low: 84,
    medium: 74,
    high: 60,
  }[input.budget];

  const backgroundBase = {
    low: 88,
    medium: 72,
    high: 58,
  }[input.background];

  const mediumModifier = {
    water: { buildability: 6, novelty: 5, resilience: 5 },
    ice: { buildability: 2, novelty: 7, resilience: 8 },
    liquid_argon: { buildability: -4, novelty: 9, resilience: 2 },
    scintillator: { buildability: 3, novelty: 6, resilience: 4 },
    hybrid: { buildability: -7, novelty: 12, resilience: 3 },
  }[input.medium];

  const noveltyLift = Math.round(input.novelty_priority * 0.28);

  return {
    sensitivity: clampScore(58 + bandBonus + noveltyLift),
    buildability: clampScore(buildabilityBase + mediumModifier.buildability),
    cost_efficiency: clampScore(buildabilityBase + 8 - noveltyLift),
    novelty: clampScore(35 + noveltyLift + mediumModifier.novelty),
    resilience: clampScore(backgroundBase + mediumModifier.resilience),
  };
}

function buildSpecies(input: DetectorInput): DetectorSpecies[] {
  const noveltyDescriptor = getNoveltyDescriptor(input.novelty_priority);

  return [
    {
      name: `${formatMediumLabel(input.medium)} Scout Shell`,
      role: "Outer scout",
      material: formatMediumLabel(input.medium),
      signature: `${formatEnergyBandLabel(input.energy_band)} candidate detection`,
      operating_window: `${formatBackgroundLabel(input.background)} background regime`,
      advantage:
        "Builds the first detection horizon and keeps the ecosystem responsive to early signals.",
      modality: "Radio",
      density: "Sparse",
    },
    {
      name: `${formatMediumLabel(input.medium)} Resolver Core`,
      role: "Inner resolver",
      material: formatMediumLabel(input.medium),
      signature: `${formatPhysicsGoalLabel(input.physics_goal)} reconstruction`,
      operating_window: `${formatBudgetLabel(input.budget)} deployment envelope`,
      advantage:
        "Focuses the detector around the highest-value reconstruction zone for the target mission.",
      modality: "Optical",
      density: "Dense",
    },
    {
      name: "Calibration Memory Corridors",
      role: "Memory tissue",
      material: "Cross-calibration lattice",
      signature: `${noveltyDescriptor} adaptation bias`,
      operating_window: "Continuous calibration loop",
      advantage:
        "Tracks detector drift and preserves evolutionary memory across configuration updates.",
      modality: "Calibration",
      density: "Filament",
    },
  ];
}

function buildMorphModes(input: DetectorInput): MorphMode[] {
  const noveltyDescriptor = getNoveltyDescriptor(input.novelty_priority);

  return [
    {
      name: "Rare Event Focus Mode",
      description: `Biases the stack toward cleaner ${formatPhysicsGoalLabel(input.physics_goal).toLowerCase()} reads with tighter selection logic.`,
      instrument_shift:
        "Elevates resolver density, tightens acceptance, and leans on calibration memory.",
    },
    {
      name: "Noise Defense Mode",
      description: `Responds to the ${formatBackgroundLabel(input.background).toLowerCase()} background regime with stronger veto and filtering behavior.`,
      instrument_shift:
        "Shifts energy toward background rejection, subsystem synchronization, and outer-shell filtering.",
    },
    {
      name: `${noveltyDescriptor} Mode`,
      description:
        "Applies the requested innovation pressure to how aggressively the detector reconfigures itself.",
      instrument_shift:
        "Scales experimental branching without losing a coherent operator-facing story.",
    },
  ];
}

function buildLifecyclePlan(input: DetectorInput): LifecycleStage[] {
  return [
    {
      phase: "Birth",
      horizon: "Phase 01",
      objective: `Deploy the first ${formatMediumLabel(input.medium).toLowerCase()} species set for ${formatPhysicsGoalLabel(input.physics_goal).toLowerCase()}.`,
      deliverable:
        "Initial subsystem constellation with baseline scoring and telemetry.",
    },
    {
      phase: "Growth",
      horizon: "Phase 02",
      objective:
        "Expand the strongest scout and resolver regions once early trials reveal the best-performing branches.",
      deliverable:
        "Scaled core geometry with improved reconstruction confidence and broader sensing coverage.",
    },
    {
      phase: "Adaptation",
      horizon: "Phase 03",
      objective:
        "Reweight calibration, veto behavior, and density based on observed event patterns.",
      deliverable:
        "Adaptive operating presets that keep the detector legible as a living ecosystem.",
    },
    {
      phase: "Reproduction",
      horizon: "Phase 04",
      objective:
        "Carry top-performing traits into the next detector generation without discarding lifecycle knowledge.",
      deliverable:
        "Upgrade roadmap with preserved species memory and scored tradeoffs.",
    },
  ];
}

function buildTradeoffs(input: DetectorInput): TradeoffItem[] {
  return [
    {
      axis: "Novelty pressure",
      upside:
        "Higher novelty produces more distinctive ecosystem topologies and a stronger frontier-research identity.",
      downside:
        "Aggressive novelty can reduce near-term build realism or stakeholder comfort.",
      mitigation:
        "Use lifecycle staging so novel branches are introduced gradually instead of all at once.",
    },
    {
      axis: "Dense versus sparse sensing",
      upside:
        "Dense cores improve reconstruction and interpretability for high-value events.",
      downside:
        "They increase coordination burden and system complexity.",
      mitigation:
        "Preserve sparse scout layers so the ecosystem remains adaptive rather than brittle.",
    },
    {
      axis: `${formatMediumLabel(input.medium)} deployment profile`,
      upside:
        `The ${formatMediumLabel(input.medium).toLowerCase()} medium creates a crisp scientific identity and clear instrumentation narrative.`,
      downside:
        `It must still operate within a ${formatBudgetLabel(input.budget).toLowerCase()} budget under ${formatBackgroundLabel(input.background).toLowerCase()} conditions.`,
      mitigation:
        "Keep the calibration and veto species explicit so environmental and cost constraints stay visible.",
    },
  ];
}

function buildFallbackDesign(
  input: DetectorInput,
  source: DetectorEcosystem["meta"]["source"],
  options?: NormalizeOptions,
): DetectorEcosystem {
  const noveltyDescriptor = getNoveltyDescriptor(input.novelty_priority);

  return {
    id: createDesignId(input),
    title: `EVOQ ${formatPhysicsGoalLabel(input.physics_goal)} ${formatMediumLabel(input.medium)}`,
    summary: `A living detector ecosystem optimized for ${input.physics_goal} in ${input.medium}.`,
    thesis: `This local fallback concept uses ${formatEnergyBandLabel(input.energy_band)}, ${formatBackgroundLabel(input.background).toLowerCase()} conditions, and a ${input.novelty_priority}/100 ${noveltyDescriptor.toLowerCase()} novelty setting to keep the product flow available when a remote result is not returned.`,
    input,
    species: buildSpecies(input),
    morph_modes: buildMorphModes(input),
    lifecycle_plan: buildLifecyclePlan(input),
    scores: buildScores(input),
    tradeoffs: buildTradeoffs(input),
    meta: {
      source,
      generated_at: new Date().toISOString(),
      inference_api_url: options?.inferenceApiUrl,
      fallback_reason: options?.fallbackReason,
    },
  };
}

function normalizeRawDesign(
  design: Partial<RawDetectorDesign>,
  input: DetectorInput,
  source: DetectorEcosystem["meta"]["source"],
  options?: NormalizeOptions,
): DetectorEcosystem {
  return {
    id: typeof design.id === "string" ? design.id : createDesignId(input),
    title:
      typeof design.title === "string"
        ? formatTitleToken(design.title)
        : `EVOQ ${formatPhysicsGoalLabel(input.physics_goal)} ${formatMediumLabel(input.medium)}`,
    summary:
      typeof design.summary === "string"
        ? design.summary
        : `A living detector ecosystem optimized for ${input.physics_goal} in ${input.medium}.`,
    thesis:
      `This ecosystem is normalized from the live model schema and framed as a productized detector narrative for ${formatPhysicsGoalLabel(input.physics_goal).toLowerCase()}.`,
    input,
    species: normalizeRawSpecies(design.species),
    morph_modes: normalizeRawMorphModes(design.morph_modes),
    lifecycle_plan: normalizeRawLifecycle(design.life_cycle),
    scores: normalizeRawScores(design.scores),
    tradeoffs: normalizeRawTradeoffs(design.tradeoffs),
    meta: {
      source,
      generated_at: new Date().toISOString(),
      inference_api_url: options?.inferenceApiUrl,
      fallback_reason: options?.fallbackReason,
    },
  };
}

export function normalizeLibraryDesign(candidate: unknown) {
  const input =
    isObject(candidate) && isObject(candidate.input)
      ? parseDetectorInput(candidate.input)
      : defaultDetectorInput;

  if (isRawDetectorDesign(candidate)) {
    return normalizeRawDesign(candidate, input, "library");
  }

  return buildFallbackDesign(input, "library", {
    fallbackReason: "Library entry did not match the expected model schema.",
  });
}

export function normalizeGeneratedDesign(
  candidate: unknown,
  input: DetectorInput,
  source: DetectorEcosystem["meta"]["source"],
  options?: NormalizeOptions,
): DetectorEcosystem {
  const fallback = buildFallbackDesign(input, source, options);

  if (isRawDetectorDesign(candidate)) {
    const normalizedInput =
      isObject(candidate.input) ? parseDetectorInput(candidate.input) : input;
    return normalizeRawDesign(candidate, normalizedInput, source, options);
  }

  if (!isRichDetectorDesign(candidate)) {
    return fallback;
  }

  return {
    ...fallback,
    id: typeof candidate.id === "string" ? candidate.id : fallback.id,
    title:
      typeof candidate.title === "string" ? candidate.title : fallback.title,
    summary:
      typeof candidate.summary === "string"
        ? candidate.summary
        : fallback.summary,
    thesis:
      typeof candidate.thesis === "string" ? candidate.thesis : fallback.thesis,
    species: normalizeRichSpecies(candidate.species, fallback.species),
    morph_modes: normalizeRichMorphModes(
      candidate.morph_modes,
      fallback.morph_modes,
    ),
    lifecycle_plan: normalizeRichLifecycle(
      candidate.lifecycle_plan,
      fallback.lifecycle_plan,
    ),
    scores: normalizeRichScores(candidate.scores, fallback.scores),
    tradeoffs: normalizeRichTradeoffs(candidate.tradeoffs, fallback.tradeoffs),
    meta: {
      ...fallback.meta,
      source,
    },
  };
}
