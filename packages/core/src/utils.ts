import type { StyleInput } from "./types.js";

/** Clamps a number between `min` and `max`, returning `min` for `NaN`. */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

function toKebabCase(key: string): string {
  if (key.startsWith("--")) return key;
  return key.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
}

/** Converts a style string or object into a normalized CSS string. */
export function toStyleString(input: StyleInput): string {
  if (!input) return "";
  if (typeof input === "string") {
    return input.trim().replace(/;+$/, "");
  }

  const parts: string[] = [];
  for (const [key, value] of Object.entries(input)) {
    if (value === null || value === undefined || value === "") continue;
    parts.push(`${toKebabCase(key)}: ${value}`);
  }
  return parts.join("; ");
}

/** Merges multiple style inputs into a single CSS string. */
export function mergeStyle(...inputs: StyleInput[]): string {
  const parts: string[] = [];
  for (const input of inputs) {
    const serialized = toStyleString(input);
    if (serialized) parts.push(serialized);
  }
  return parts.join("; ");
}

/** Joins truthy class names into a space-delimited string. */
export function mergeClass(
  ...classes: Array<string | null | undefined | false>
): string {
  return classes.filter(Boolean).join(" ");
}
