import type { CompareSliderInstance, CompareSliderState } from "@compair/core";
import { getContext, setContext } from "svelte";

export interface CompareContext {
  readonly slider: CompareSliderInstance;
  readonly state: CompareSliderState;
}

const CONTEXT_KEY = Symbol("compair");

export function setCompareContext(ctx: CompareContext): CompareContext {
  return setContext(CONTEXT_KEY, ctx);
}

export function useCompareContext(): CompareContext {
  const ctx = getContext<CompareContext | undefined>(CONTEXT_KEY);
  if (!ctx) {
    throw new Error("Compare compound parts must be rendered inside <Compare.Root>.");
  }
  return ctx;
}

export function bindDom(
  node: HTMLElement,
  bindFn: (el: HTMLElement) => () => void,
) {
  let cleanup = bindFn(node);
  return {
    update(nextBindFn: (el: HTMLElement) => () => void) {
      cleanup();
      cleanup = nextBindFn(node);
    },
    destroy() {
      cleanup();
    },
  };
}
