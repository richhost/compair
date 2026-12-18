import { createContext, useContext } from "react";
import type { UseCompareReturn } from "./use-compare.js";

export const CompareContext = createContext<UseCompareReturn | null>(null);

export function useCompareContext(): UseCompareReturn {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("Compare compound parts must be rendered inside <Compare.Root>.");
  }
  return ctx;
}
