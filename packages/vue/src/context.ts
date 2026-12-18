import { inject, provide, type InjectionKey } from "vue";
import type { UseCompareReturn } from "./use-compare.js";

const COMPARE_KEY: InjectionKey<UseCompareReturn> = Symbol("compair");

export function provideCompareContext(ctx: UseCompareReturn): void {
  provide(COMPARE_KEY, ctx);
}

export function useCompareContext(): UseCompareReturn {
  const ctx = inject(COMPARE_KEY);
  if (!ctx) {
    throw new Error("Compare compound parts must be rendered inside <Compare.Root>.");
  }
  return ctx;
}
