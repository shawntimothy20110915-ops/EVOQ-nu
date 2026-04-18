import designLibraryData from "@/data/designs.json";
import { normalizeLibraryDesign } from "@/lib/generation";

const designLibrary = (designLibraryData as unknown[]).map(normalizeLibraryDesign);

export function getDesignLibrary() {
  return designLibrary;
}

export function getDesignById(id: string) {
  return designLibrary.find((design) => design.id === id) ?? null;
}
