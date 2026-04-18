import type { DetectorEcosystem } from "@/types/evoq";

const STORAGE_KEY = "evoq-generated-designs";
const designCache = new Map<string, DetectorEcosystem | null>();

function readStoredDesigns(): Record<string, DetectorEcosystem> {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    if (!rawValue) {
      return {};
    }

    const parsed = JSON.parse(rawValue) as Record<string, DetectorEcosystem>;
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveGeneratedDesign(design: DetectorEcosystem) {
  if (typeof window === "undefined") {
    return;
  }

  const current = readStoredDesigns();
  current[design.id] = design;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  designCache.set(design.id, design);
}

export function loadGeneratedDesign(id: string) {
  if (designCache.has(id)) {
    return designCache.get(id) ?? null;
  }

  const current = readStoredDesigns();
  const design = current[id] ?? null;
  designCache.set(id, design);
  return design;
}
