import {
  createCompareSlider,
  type CompareSliderOptions,
} from "@compair/core";
import { untrack } from "svelte";

/** Reactive Svelte 5 runes primitive wrapping `@compair/core`'s `createCompareSlider`. */
export function createCompare(
  getOptions: () => CompareSliderOptions = () => ({}),
) {
  const slider = untrack(() => createCompareSlider(getOptions()));
  let snap = $state.raw(slider.getSnapshot());

  $effect.pre(() => {
    snap = slider.getSnapshot();
    return slider.subscribe(() => {
      snap = slider.getSnapshot();
    });
  });

  $effect.pre(() => {
    slider.setOptions(getOptions());
  });

  const rootAttrs = $derived(slider.getRootAttrs(snap));
  const beforeAttrs = $derived(slider.getBeforeAttrs(snap));
  const afterAttrs = $derived(slider.getAfterAttrs(snap));
  const dividerAttrs = $derived(slider.getDividerAttrs(snap));
  const handleAttrs = $derived(slider.getHandleAttrs(snap));

  return {
    get state() {
      return snap;
    },
    get rootAttrs() {
      return rootAttrs;
    },
    get beforeAttrs() {
      return beforeAttrs;
    },
    get afterAttrs() {
      return afterAttrs;
    },
    get dividerAttrs() {
      return dividerAttrs;
    },
    get handleAttrs() {
      return handleAttrs;
    },
    slider,
    bindRoot: slider.bindRoot,
    bindHandle: slider.bindHandle,
    setPosition: slider.setPosition,
    increment: slider.increment,
    decrement: slider.decrement,
    reset: slider.reset,
  };
}
