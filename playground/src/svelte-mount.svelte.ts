import type { DragMode, Orientation } from "@compair/core";
import { mount, unmount } from "svelte";
import type { BenchSceneChoice } from "./main.js";
import SvelteDemo from "./svelte-demo.svelte";

export function mountSvelteDemo(target: HTMLElement) {
  const props = $state<{
    orientation: Orientation;
    disabled: boolean;
    dragMode: DragMode;
    touchSlop: number;
    sceneChoice: BenchSceneChoice;
  }>({
    orientation: "horizontal",
    disabled: false,
    dragMode: "auto",
    touchSlop: 8,
    sceneChoice: "mixed",
  });

  const instance = mount(SvelteDemo, { target, props });

  return {
    setOptions(next: {
      orientation?: Orientation;
      disabled?: boolean;
      dragMode?: DragMode;
      touchSlop?: number;
      sceneChoice?: BenchSceneChoice;
    }) {
      if (next.orientation !== undefined) props.orientation = next.orientation;
      if (next.disabled !== undefined) props.disabled = next.disabled;
      if (next.dragMode !== undefined) props.dragMode = next.dragMode;
      if (next.touchSlop !== undefined) props.touchSlop = next.touchSlop;
      if (next.sceneChoice !== undefined) props.sceneChoice = next.sceneChoice;
    },
    destroy() {
      unmount(instance);
    },
  };
}
