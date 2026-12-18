import {
  createCompareSlider,
  type CompareSliderInstance,
  type CompareSliderOptions,
  type CompareSliderState,
} from "@compair/core";
import {
  createEffect,
  createSignal,
  onCleanup,
  untrack,
  type Accessor,
} from "solid-js";

export interface CreateCompareReturn {
  state: Accessor<CompareSliderState>;
  slider: CompareSliderInstance;
  rootRef: (element: HTMLElement) => void;
  handleRef: (element: HTMLElement) => void;
  setPosition: (value: number) => void;
  increment: (amount?: number) => void;
  decrement: (amount?: number) => void;
  reset: () => void;
}

/** Reactive Solid 2.0 primitive wrapping `@compair/core`'s `createCompareSlider`. */
export function createCompare(
  options: Accessor<CompareSliderOptions>,
): CreateCompareReturn {
  const slider = createCompareSlider(untrack(options));
  const [state, setState] = createSignal(slider.getSnapshot());

  const unsubscribe = slider.subscribe(() => {
    setState(slider.getSnapshot());
  });
  onCleanup(unsubscribe);

  createEffect(options, (nextOptions) => {
    slider.setOptions(nextOptions);
  });

  let cleanRoot: (() => void) | undefined;
  let cleanHandle: (() => void) | undefined;

  onCleanup(() => {
    cleanRoot?.();
    cleanHandle?.();
  });

  const rootRef = (element: HTMLElement) => {
    cleanRoot?.();
    cleanRoot = slider.bindRoot(element);
  };

  const handleRef = (element: HTMLElement) => {
    cleanHandle?.();
    cleanHandle = slider.bindHandle(element);
  };

  return {
    state,
    slider,
    rootRef,
    handleRef,
    setPosition: slider.setPosition,
    increment: slider.increment,
    decrement: slider.decrement,
    reset: slider.reset,
  };
}
