// EVOQ-ν physics core.
//
// Turns a detector brief into numbers a physicist can check:
//   events/yr  = (reference rate per kt·yr for the source) × target mass × efficiency
//   background = events/yr × background ratio for the regime
//   Z(T)       = S·T / sqrt((S + B)·T)          (simple counting significance)
//   T(5σ)      = 25 (S + B) / S²                 (years until Z reaches 5)
// plus Cherenkov threshold, Frank–Tamm photon yield and light attenuation for the medium.
//
// Every constant below is a textbook or published-experiment value, rounded.
// Lines marked [ASSUMED] are order-of-magnitude choices, not measurements.

import type {
  BackgroundRegime,
  BudgetBand,
  DetectorInput,
  EnergyBand,
  MediumType,
  PhysicsGoal,
} from "@/types/evoq";

const FINE_STRUCTURE = 1 / 137.036;
const ELECTRON_MASS_MEV = 0.511;
const MUON_MASS_MEV = 105.66;

export interface MediumProperties {
  label: string;
  refractive_index: number;
  /** Lowest neutrino energy the medium can trigger on at kt-to-Gt scale, in MeV. */
  threshold_mev: number;
  /** Light attenuation (absorption) length in metres. */
  attenuation_m: number;
  /** Scintillation photons per MeV deposited (0 = Cherenkov only). */
  scintillation_per_mev: number;
  /** Target mass in kilotonnes for each budget band. */
  mass_kt: Record<BudgetBand, number>;
  reference: string;
}

export const MEDIA: Record<MediumType, MediumProperties> = {
  water: {
    label: "Water Cherenkov",
    refractive_index: 1.33,
    threshold_mev: 4,
    attenuation_m: 80,
    scintillation_per_mev: 0,
    mass_kt: { low: 1, medium: 22.5, high: 188 },
    reference: "Super-Kamiokande 22.5 kt fiducial; Hyper-K 188 kt fiducial",
  },
  ice: {
    label: "Deep glacial ice",
    refractive_index: 1.31,
    threshold_mev: 10_000,
    attenuation_m: 100,
    scintillation_per_mev: 0,
    mass_kt: { low: 100_000, medium: 1_000_000, high: 8_000_000 },
    reference: "IceCube ~1 km³ (1 Gt); IceCube-Gen2 ~8 km³; DeepCore threshold ~10 GeV",
  },
  liquid_argon: {
    label: "Liquid argon TPC",
    refractive_index: 1.23,
    threshold_mev: 5,
    attenuation_m: 0.9, // Rayleigh scattering length at 128 nm
    scintillation_per_mev: 40_000,
    mass_kt: { low: 0.1, medium: 1, high: 40 },
    reference: "SBND ~0.1 kt; DUNE far detector 40 kt",
  },
  scintillator: {
    label: "Liquid scintillator",
    refractive_index: 1.5,
    threshold_mev: 1,
    attenuation_m: 20,
    scintillation_per_mev: 10_000,
    mass_kt: { low: 0.02, medium: 1, high: 20 },
    reference: "Daya Bay 20 t; KamLAND 1 kt; JUNO 20 kt",
  },
  hybrid: {
    label: "Water-based liquid scintillator (hybrid)",
    refractive_index: 1.34,
    threshold_mev: 2,
    attenuation_m: 40, // [ASSUMED] between water and scintillator
    scintillation_per_mev: 1_000, // [ASSUMED] ~10% organic loading
    mass_kt: { low: 1, medium: 25, high: 100 },
    reference: "THEIA concept 25–100 kt",
  },
};

export interface SourceModel {
  label: string;
  channel: string;
  /** Typical neutrino energy in MeV, used for the threshold check. */
  typical_energy_mev: number;
  /** Signal events per kilotonne of target per year at 100% efficiency. */
  events_per_kt_year: number;
  reference: string;
}

// Reference rates per kt·yr.
//  MeV: reactor antineutrinos by inverse beta decay, 1 km from a 3 GW(th) core.
//       5.8e-43 cm² per fission × 9.4e19 fissions/s / (4π (1 km)²) × 6.7e31 free protons/kt
//       × 3.156e7 s/yr ≈ 9e5 per kt·yr (cross-checked against KamLAND scaled to 1 km).
//  GeV: atmospheric neutrinos, Super-K ~8 contained events/day in 22.5 kt ≈ 130 per kt·yr.
//  TeV–PeV: astrophysical diffuse flux, IceCube HESE ~8 astrophysical events/yr per Gt.
//  EeV: cosmogenic neutrinos, not yet detected; ~0.01 per Gt·yr [ASSUMED, model-dependent].
export const SOURCES: Record<EnergyBand, SourceModel> = {
  MeV: {
    label: "Reactor antineutrinos (3 GW core at 1 km)",
    channel: "Inverse beta decay  ν̄e + p → e⁺ + n",
    typical_energy_mev: 4,
    events_per_kt_year: 9.0e5,
    reference: "Vogel & Beacom 1999 cross-section; KamLAND rate",
  },
  GeV: {
    label: "Atmospheric neutrinos",
    channel: "Charged current  νμ + N → μ + X",
    typical_energy_mev: 1_000,
    events_per_kt_year: 130,
    reference: "Super-Kamiokande fully-contained rate",
  },
  "TeV-PeV": {
    label: "Astrophysical diffuse flux",
    channel: "Deep inelastic scattering  ν + N → ℓ + hadrons",
    typical_energy_mev: 1e8,
    events_per_kt_year: 8 / 1e6,
    reference: "IceCube HESE 7.5-year sample",
  },
  EeV: {
    label: "Cosmogenic (GZK) neutrinos",
    channel: "Askaryan radio emission from the cascade",
    typical_energy_mev: 1e12,
    events_per_kt_year: 0.01 / 1e6,
    reference: "[ASSUMED] mid-range cosmogenic models; current limits from IceCube and ARA",
  },
};

// Galactic core-collapse supernova at 10 kpc, events per kt of target.
const SUPERNOVA_EVENTS_PER_KT: Record<MediumType, number> = {
  water: 250, // Super-K ~8,000 IBD in 32 kt
  ice: 0, // IceCube sees a collective PMT rate rise, not single events
  liquid_argon: 75, // DUNE ~3,000 νe-Ar in 40 kt
  scintillator: 250, // JUNO ~5,000 IBD in 20 kt
  hybrid: 250,
};
const GALACTIC_SUPERNOVA_RATE_PER_YEAR = 0.016; // ~1.6 per century

// Free protons per kt relative to water (inverse beta decay needs free protons).
// Water H2O: 6.7e31/kt; CH2 scintillator: 8.6e31/kt; argon has none.
const FREE_PROTON_FACTOR: Record<MediumType, number> = {
  water: 1,
  ice: 1,
  liquid_argon: 0,
  scintillator: 1.28,
  hybrid: 1.03, // [ASSUMED] ~10% organic loading
};

const BACKGROUND_RATIO: Record<BackgroundRegime, number> = {
  low: 0.2, // [ASSUMED] deep site, good shielding
  medium: 1,
  high: 5,
};

const GOAL_EFFECT: Record<PhysicsGoal, { efficiency: number; background: number; note: string }> = {
  rare_event_capture: { efficiency: 0.9, background: 1, note: "Loose cuts keep efficiency high." },
  hybrid_discovery: { efficiency: 0.75, background: 0.8, note: "Two readouts trade some efficiency for cleaner events." },
  supernova_burst: { efficiency: 0.95, background: 0.05, note: "A 10 s burst window makes background almost vanish." },
  directional_reconstruction: { efficiency: 0.6, background: 0.5, note: "Direction cuts reject isotropic background but lose events." },
  background_rejection: { efficiency: 0.7, background: 0.25, note: "An active veto removes ~75% of background." },
};

export interface PhysicsReport {
  medium: MediumProperties;
  source: SourceModel;
  target_mass_kt: number;
  /** False when the medium cannot trigger on this energy band at this scale. */
  energy_reachable: boolean;
  efficiency: number;
  signal_per_year: number;
  background_per_year: number;
  significance_5yr: number;
  years_to_5_sigma: number | null;
  cherenkov: {
    angle_deg: number;
    electron_threshold_mev: number;
    muon_threshold_mev: number;
    photons_per_cm: number;
  };
  supernova?: { events_at_10_kpc: number; chance_per_decade: number };
  verdict: string;
  notes: string[];
}

/** Cherenkov threshold kinetic energy for a particle of mass m in a medium of index n. */
export function cherenkovThresholdMeV(massMeV: number, n: number) {
  const gammaThreshold = 1 / Math.sqrt(1 - 1 / (n * n));
  return massMeV * (gammaThreshold - 1);
}

/** Cherenkov angle for β → 1: cos θ = 1/n. */
export function cherenkovAngleDeg(n: number) {
  return (Math.acos(1 / n) * 180) / Math.PI;
}

/** Frank–Tamm photon yield per cm for a β → 1, unit-charge track between λ1 and λ2 (nm). */
export function frankTammPhotonsPerCm(n: number, lambda1Nm = 300, lambda2Nm = 600) {
  const inverseCm = (nm: number) => 1 / (nm * 1e-7);
  const sin2 = 1 - 1 / (n * n);
  return 2 * Math.PI * FINE_STRUCTURE * (inverseCm(lambda1Nm) - inverseCm(lambda2Nm)) * sin2;
}

/** Counting significance S/√(S+B) after `years` of running. */
export function countingSignificance(signalPerYear: number, backgroundPerYear: number, years: number) {
  const s = signalPerYear * years;
  const b = backgroundPerYear * years;
  return s + b > 0 ? s / Math.sqrt(s + b) : 0;
}

/** Years until S/√(S+B) reaches 5: T = 25 (S + B) / S². */
export function yearsToFiveSigma(signalPerYear: number, backgroundPerYear: number) {
  if (signalPerYear <= 0) return null;
  return (25 * (signalPerYear + backgroundPerYear)) / (signalPerYear * signalPerYear);
}

export function computeDetectorPhysics(input: DetectorInput): PhysicsReport {
  const medium = MEDIA[input.medium];
  const source = SOURCES[input.energy_band];
  const goal = GOAL_EFFECT[input.physics_goal];
  const massKt = medium.mass_kt[input.budget];
  const n = medium.refractive_index;

  const energyReachable = source.typical_energy_mev >= medium.threshold_mev;
  const efficiency = energyReachable ? goal.efficiency : 0;
  const targetFactor = input.energy_band === "MeV" ? FREE_PROTON_FACTOR[input.medium] : 1;
  const signal = source.events_per_kt_year * massKt * efficiency * targetFactor;
  const background = signal * BACKGROUND_RATIO[input.background] * goal.background;

  const notes: string[] = [goal.note];
  if (!energyReachable) {
    notes.push(
      `${medium.label} triggers above about ${formatEnergy(medium.threshold_mev)}, so ${source.label.toLowerCase()} near ${formatEnergy(source.typical_energy_mev)} stay invisible.`,
    );
  }
  if (input.energy_band === "MeV" && targetFactor === 0) {
    notes.push("Argon has no free protons, so reactor antineutrinos cannot interact by inverse beta decay.");
  }
  if (input.energy_band === "EeV") {
    notes.push("Cosmogenic neutrinos have never been detected; the rate is a model range, not a measurement.");
  }
  if (medium.attenuation_m < 5) {
    notes.push(`Light travels only ~${medium.attenuation_m} m before scattering, so readout must be dense or charge-based.`);
  }

  let supernova: PhysicsReport["supernova"];
  if (input.physics_goal === "supernova_burst") {
    const events = SUPERNOVA_EVENTS_PER_KT[input.medium] * massKt * goal.efficiency;
    supernova = {
      events_at_10_kpc: events,
      chance_per_decade: 1 - Math.exp(-GALACTIC_SUPERNOVA_RATE_PER_YEAR * 10),
    };
    if (input.medium === "ice") {
      notes.push("Ice arrays see a supernova as a rise in the whole array's noise rate, not as single events.");
    }
  }

  const significance = countingSignificance(signal, background, 5);
  const years = yearsToFiveSigma(signal, background);

  return {
    medium,
    source,
    target_mass_kt: massKt,
    energy_reachable: energyReachable,
    efficiency,
    signal_per_year: signal,
    background_per_year: background,
    significance_5yr: significance,
    years_to_5_sigma: years,
    cherenkov: {
      angle_deg: cherenkovAngleDeg(n),
      electron_threshold_mev: cherenkovThresholdMeV(ELECTRON_MASS_MEV, n),
      muon_threshold_mev: cherenkovThresholdMeV(MUON_MASS_MEV, n),
      photons_per_cm: frankTammPhotonsPerCm(n),
    },
    supernova,
    verdict: buildVerdict(energyReachable, years, supernova),
    notes,
  };
}

/** Sensitivity score 0–100 from the 5-year significance: 100 · (1 − e^(−Z/5)). */
export function sensitivityScore(report: PhysicsReport) {
  const z = report.supernova
    ? Math.sqrt(Math.max(report.supernova.events_at_10_kpc, 0))
    : report.significance_5yr;
  return Math.max(0, Math.min(100, Math.round(100 * (1 - Math.exp(-z / 5)))));
}

function buildVerdict(
  reachable: boolean,
  years: number | null,
  supernova: PhysicsReport["supernova"],
) {
  if (!reachable) return "This medium cannot see this energy band. Pick another medium.";
  if (years === null && !supernova) return "No events expected with this medium and source.";
  if (supernova) {
    return supernova.events_at_10_kpc >= 100
      ? "Would record a galactic supernova in rich detail."
      : supernova.events_at_10_kpc >= 1
        ? "Would catch a galactic supernova, but with few events."
        : "Too small to register a galactic supernova.";
  }
  if (years === null) return "No signal expected.";
  if (years < 1) return "Discovery-level signal in under a year.";
  if (years <= 10) return `Reaches 5σ in about ${years.toFixed(1)} years.`;
  return `Needs about ${formatCount(years)} years for 5σ. Scale up the target.`;
}

export function formatEnergy(mev: number) {
  if (mev >= 1e12) return `${(mev / 1e12).toPrecision(2)} EeV`;
  if (mev >= 1e9) return `${(mev / 1e9).toPrecision(2)} PeV`;
  if (mev >= 1e6) return `${(mev / 1e6).toPrecision(2)} TeV`;
  if (mev >= 1e3) return `${(mev / 1e3).toPrecision(2)} GeV`;
  return `${mev.toPrecision(2)} MeV`;
}

export function formatCount(value: number) {
  if (value === 0) return "0";
  if (value >= 1e5 || value < 0.01) return value.toExponential(1);
  if (value >= 100) return Math.round(value).toLocaleString("en-US");
  return value.toPrecision(2);
}

export function formatMass(kt: number) {
  if (kt >= 1e6) return `${(kt / 1e6).toPrecision(2)} Gt`;
  if (kt >= 1) return `${formatCount(kt)} kt`;
  return `${formatCount(kt * 1000)} t`;
}
