import type {
  BackgroundRegime,
  BudgetBand,
  DetectorInput,
  EnergyBand,
  MediumType,
  PhysicsGoal,
} from "@/types/evoq";

type Option<T extends string> = {
  label: string;
  value: T;
};

export const energyBandOptions: Array<Option<EnergyBand>> = [
  { label: "MeV", value: "MeV" },
  { label: "GeV", value: "GeV" },
  { label: "TeV-PeV", value: "TeV-PeV" },
  { label: "EeV", value: "EeV" },
];

export const physicsGoalOptions: Array<Option<PhysicsGoal>> = [
  { label: "Rare Event Capture", value: "rare_event_capture" },
  { label: "Hybrid Discovery", value: "hybrid_discovery" },
  { label: "Supernova Burst", value: "supernova_burst" },
  {
    label: "Directional Reconstruction",
    value: "directional_reconstruction",
  },
  { label: "Background Rejection", value: "background_rejection" },
];

export const mediumOptions: Array<Option<MediumType>> = [
  { label: "Water", value: "water" },
  { label: "Ice", value: "ice" },
  { label: "Liquid Argon", value: "liquid_argon" },
  { label: "Scintillator", value: "scintillator" },
  { label: "Hybrid", value: "hybrid" },
];

export const budgetOptions: Array<Option<BudgetBand>> = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

export const backgroundOptions: Array<Option<BackgroundRegime>> = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

export const noveltyBands = [
  { label: "Conservative", min: 0, max: 24 },
  { label: "Measured", min: 25, max: 44 },
  { label: "Balanced", min: 45, max: 64 },
  { label: "Adventurous", min: 65, max: 84 },
  { label: "Frontier", min: 85, max: 100 },
] as const;

export const defaultDetectorInput: DetectorInput = {
  energy_band: "GeV",
  physics_goal: "hybrid_discovery",
  medium: "hybrid",
  budget: "medium",
  background: "medium",
  novelty_priority: 68,
};

export const navLinks = [
  { href: "/generate", label: "Generate" },
  { href: "/explorer", label: "Explorer" },
  { href: "/teacher", label: "Teacher" },
] as const;

export function formatTitleToken(value: string) {
  return value
    .replaceAll(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function labelFromOptions<T extends string>(
  options: ReadonlyArray<Option<T>>,
  value: T,
) {
  return (
    options.find((option) => option.value === value)?.label ??
    formatTitleToken(value)
  );
}

export function formatEnergyBandLabel(value: EnergyBand) {
  return labelFromOptions(energyBandOptions, value);
}

export function formatPhysicsGoalLabel(value: PhysicsGoal) {
  return labelFromOptions(physicsGoalOptions, value);
}

export function formatMediumLabel(value: MediumType) {
  return labelFromOptions(mediumOptions, value);
}

export function formatBudgetLabel(value: BudgetBand) {
  return labelFromOptions(budgetOptions, value);
}

export function formatBackgroundLabel(value: BackgroundRegime) {
  return labelFromOptions(backgroundOptions, value);
}

export function getNoveltyDescriptor(value: number) {
  return (
    noveltyBands.find((band) => value >= band.min && value <= band.max)?.label ??
    noveltyBands[noveltyBands.length - 1].label
  );
}

export const landingMetrics = [
  {
    label: "response surfaces",
    value: "06",
    detail:
      "Input fields covering physics goals, medium, cost envelope, background, and novelty pressure.",
  },
  {
    label: "output layers",
    value: "05",
    detail:
      "Species, morph modes, lifecycle sequencing, score profile, and tradeoff framing.",
  },
  {
    label: "handoff model",
    value: "BFF",
    detail:
      "Requests are handled server-side for privacy, reliability, and a cleaner browser experience.",
  },
] as const;

export const teacherSections = [
  {
    eyebrow: "Novelty",
    title: "Why the detector ecosystem framing matters",
    points: [
      {
        title: "It makes architecture legible",
        copy:
          "Instead of dumping a blob of generated prose, EVOQ-ν decomposes the design into species, morph modes, and lifecycle phases. That gives users a much faster path to understanding what the system is trying to do.",
      },
      {
        title: "It supports premium scientific storytelling",
        copy:
          "The detector reads like an advanced product or mission system, not a generic text response. That is useful for demos, fundraising, internal reviews, and collaborator onboarding.",
      },
    ],
  },
  {
    eyebrow: "Architecture",
    title: "How the MVP is wired",
    points: [
      {
        title: "Frontend",
        copy:
          "Next.js App Router renders the landing, generate, explorer, teacher, and results experiences. Tailwind handles visual structure while Framer Motion adds intentional movement.",
      },
      {
        title: "Inference relay",
        copy:
          "The browser never talks to the inference service directly. The form posts to app/api/generate/route.ts, which forwards the typed payload from a server-only URL.",
      },
      {
        title: "Local fallback behavior",
        copy:
          "If the endpoint is absent or unavailable, the app synthesizes a deterministic local design in the same schema family so the interface remains fully inspectable.",
      },
    ],
  },
  {
    eyebrow: "Prototype scope",
    title: "What this prototype intentionally does not do",
    points: [
      {
        title: "Not a physics simulator",
        copy:
          "EVOQ-ν does not attempt to numerically simulate detector performance or solve full experimental design optimization. The goal is a compelling product layer around structured architecture generation.",
      },
      {
        title: "Not a data platform yet",
        copy:
          "Generated results are stored locally in the browser for this MVP. That keeps the system lightweight today, while leaving room for persistence and user accounts later.",
      },
    ],
  },
] as const;
