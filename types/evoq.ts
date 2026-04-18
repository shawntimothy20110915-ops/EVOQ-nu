export type EnergyBand = "MeV" | "GeV" | "TeV-PeV" | "EeV";

export type PhysicsGoal =
  | "rare_event_capture"
  | "hybrid_discovery"
  | "supernova_burst"
  | "directional_reconstruction"
  | "background_rejection";

export type MediumType =
  | "water"
  | "ice"
  | "liquid_argon"
  | "scintillator"
  | "hybrid";

export type BudgetBand = "low" | "medium" | "high";

export type BackgroundRegime = "low" | "medium" | "high";

export interface DetectorInput {
  energy_band: EnergyBand;
  physics_goal: PhysicsGoal;
  medium: MediumType;
  budget: BudgetBand;
  background: BackgroundRegime;
  novelty_priority: number;
}

export interface RawDetectorSpecies {
  name: string;
  role: string;
  modality: string;
  density: string;
  description: string;
}

export interface RawDetectorLifeCycle {
  birth?: string;
  growth?: string;
  adaptation?: string;
  aging?: string;
  reproduction?: string;
}

export interface RawDetectorScores {
  feasibility: number;
  novelty: number;
  resilience: number;
  modality_diversity: number;
  overall: number;
}

export interface RawDetectorDesign {
  id: string;
  title: string;
  summary: string;
  input: DetectorInput;
  species: RawDetectorSpecies[];
  morph_modes: string[];
  life_cycle: RawDetectorLifeCycle;
  scores: RawDetectorScores;
  tradeoffs: string[];
}

export interface DetectorSpecies {
  name: string;
  role: string;
  material: string;
  signature: string;
  operating_window: string;
  advantage: string;
  modality?: string;
  density?: string;
}

export interface MorphMode {
  name: string;
  description: string;
  instrument_shift: string;
}

export interface LifecycleStage {
  phase: string;
  horizon: string;
  objective: string;
  deliverable: string;
}

export interface ScoreProfile {
  sensitivity: number;
  buildability: number;
  cost_efficiency: number;
  novelty: number;
  resilience: number;
}

export interface TradeoffItem {
  axis: string;
  upside: string;
  downside: string;
  mitigation: string;
}

export interface DetectorEcosystem {
  id: string;
  title: string;
  summary: string;
  thesis: string;
  input: DetectorInput;
  species: DetectorSpecies[];
  morph_modes: MorphMode[];
  lifecycle_plan: LifecycleStage[];
  scores: ScoreProfile;
  tradeoffs: TradeoffItem[];
  meta: {
    source: "live" | "local" | "library";
    generated_at: string;
    inference_api_url?: string;
    fallback_reason?: string;
  };
}
