import test from "node:test";
import assert from "node:assert/strict";
import {
  cherenkovThresholdMeV,
  cherenkovAngleDeg,
  frankTammPhotonsPerCm,
  yearsToFiveSigma,
  countingSignificance,
  computeDetectorPhysics,
} from "../lib/physics.ts";

const base = { physics_goal: "rare_event_capture", background: "medium", novelty_priority: 50 };

test("Cherenkov thresholds in water match textbook values", () => {
  assert.ok(Math.abs(cherenkovThresholdMeV(0.511, 1.33) - 0.264) < 0.005);
  assert.ok(Math.abs(cherenkovThresholdMeV(105.66, 1.33) - 54.6) < 0.5);
  assert.ok(Math.abs(cherenkovAngleDeg(1.33) - 41.2) < 0.3);
});

test("Frank–Tamm gives ~330 photons/cm in water, 300–600 nm", () => {
  const n = frankTammPhotonsPerCm(1.33);
  assert.ok(n > 300 && n < 360, `got ${n}`);
});

test("5-sigma time is consistent with the significance formula", () => {
  const t = yearsToFiveSigma(10, 40);
  assert.ok(Math.abs(countingSignificance(10, 40, t) - 5) < 1e-9);
});

test("Super-K scale water sees ~atmospheric rate", () => {
  const r = computeDetectorPhysics({ ...base, energy_band: "GeV", medium: "water", budget: "medium" });
  assert.ok(r.signal_per_year > 2000 && r.signal_per_year < 3500, `got ${r.signal_per_year}`);
});

test("Ice cannot see MeV reactor neutrinos; argon has no free protons", () => {
  const ice = computeDetectorPhysics({ ...base, energy_band: "MeV", medium: "ice", budget: "high" });
  assert.equal(ice.energy_reachable, false);
  assert.equal(ice.signal_per_year, 0);
  const lar = computeDetectorPhysics({ ...base, energy_band: "MeV", medium: "liquid_argon", budget: "high" });
  assert.equal(lar.signal_per_year, 0);
});

test("IceCube-scale ice sees ~8 astrophysical events per Gt-year", () => {
  const r = computeDetectorPhysics({ ...base, energy_band: "TeV-PeV", medium: "ice", budget: "medium" });
  assert.ok(Math.abs(r.signal_per_year - 8 * 0.9) < 1e-6);
});

test("Galactic supernova in Super-K-scale water gives thousands of events", () => {
  const r = computeDetectorPhysics({ ...base, physics_goal: "supernova_burst", energy_band: "MeV", medium: "water", budget: "medium" });
  assert.ok(r.supernova.events_at_10_kpc > 4000);
});

test("More background never shortens the time to 5 sigma", () => {
  const lo = computeDetectorPhysics({ ...base, energy_band: "GeV", medium: "liquid_argon", budget: "medium", background: "low" });
  const hi = computeDetectorPhysics({ ...base, energy_band: "GeV", medium: "liquid_argon", budget: "medium", background: "high" });
  assert.ok(hi.years_to_5_sigma > lo.years_to_5_sigma);
});
