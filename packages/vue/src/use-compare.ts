import {
  createCompareSlider,
  type CompareSliderInstance,
  type CompareSliderOptions,
  type CompareSliderState,
} from "@compair/core";
import {
  onScopeDispose,
  readonly,
  shallowRef,
  toValue,
  watch,
  type ComponentPublicInstance,
  type MaybeRefOrGetter,
  type ShallowRef,
} from "vue";

export interface UseCompareReturn {
  state: Readonly<ShallowRef<CompareSliderState>>;
  slider: CompareSliderInstance;
  rootRef: (el: Element | ComponentPublicInstance | null) => void;
  handleRef: (el: Element | ComponentPublicInstance | null) => void;
  setPosition: (value: number) => void;
  increment: (amount?: number) => void;
  decrement: (amount?: number) => void;
  reset: () => void;
}

function resolveElement(
  el: Element | ComponentPublicInstance | null,
): HTMLElement | null {
  if (!el) return null;
  if (el instanceof HTMLElement) return el;
  if ("$el" in el && el.$el instanceof HTMLElement) return el.$el;
  return null;
}

/** Reactive Vue 3 composable wrapping `@compair/core`'s `createCompareSlider`. */
export function useCompare(
  options: MaybeRefOrGetter<CompareSliderOptions> = {},
): UseCompareReturn {
  const slider = createCompareSlider(toValue(options));
  const state = shallowRef<CompareSliderState>(slider.getSnapshot());

  const unsubscribe = slider.subscribe(() => {
    state.value = slider.getSnapshot();
  });

  watch(
    () => ({ ...toValue(options) }),
    (nextOptions) => {
      slider.setOptions(nextOptions);
    },
    { flush: "sync" },
  );

  let currentRoot: HTMLElement | null = null;
  let currentHandle: HTMLElement | null = null;
  let cleanRoot: (() => void) | null = null;
  let cleanHandle: (() => void) | null = null;

  onScopeDispose(() => {
    unsubscribe();
    cleanRoot?.();
    cleanRoot = null;
    currentRoot = null;
    cleanHandle?.();
    cleanHandle = null;
    currentHandle = null;
  });

  const rootRef = (el: Element | ComponentPublicInstance | null) => {
    const dom = resolveElement(el);
    if (dom === currentRoot) return;
    cleanRoot?.();
    currentRoot = dom;
    cleanRoot = dom ? slider.bindRoot(dom) : null;
  };

  const handleRef = (el: Element | ComponentPublicInstance | null) => {
    const dom = resolveElement(el);
    if (dom === currentHandle) return;
    cleanHandle?.();
    currentHandle = dom;
    cleanHandle = dom ? slider.bindHandle(dom) : null;
  };

  return {
    state: readonly(state),
    slider,
    rootRef,
    handleRef,
    setPosition: slider.setPosition,
    increment: slider.increment,
    decrement: slider.decrement,
    reset: slider.reset,
  };
}
