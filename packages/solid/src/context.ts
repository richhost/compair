import { createContext, useContext } from "solid-js";
import type { CreateCompareReturn } from "./create-compare.js";

export const CompareContext = createContext<CreateCompareReturn | null>(null);

export function useCompareContext(): CreateCompareReturn {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("Compare compound parts must be rendered inside <Compare.Root>.");
  }
  return ctx;
}
