import { PRESETS } from "../data/presets";

export function buildYearSequence(target) {
  const seq = [2026, 2010, 1990, 1970, 1950].filter((y) => y > target);
  seq.push(target);
  return seq;
}

export function matchPreset(city) {
  const norm = (city || "").trim().toLowerCase();
  if (!norm) return null;
  const found = Object.entries(PRESETS).find(([, d]) => d.city.toLowerCase() === norm);
  return found ? found[0] : null;
}
