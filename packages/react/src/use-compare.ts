import {
  createCompareSlider,
  type CompareSliderInstance,
  type CompareSliderOptions,
  type CompareSliderState,
} from "@compair/core";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useIsomorphicLayoutEffect } from "./utils.js";

export interface UseCompareReturn {
  state: CompareSliderState;
  slider: CompareSliderInstance;
  rootRef: (node: HTMLElement | null) => void;
  handleRef: (node: HTMLElement | null) => void;
  setPosition: (value: number) => void;
  increment: (amount?: number) => void;
  decrement: (amount?: number) => void;
  reset: () => void;
}

/** Reactive React hook wrapping `@compair/core`'s `createCompareSlider`. */
export function useCompare(options: CompareSliderOptions = {}): UseCompareReturn {
  const callbacksRef = useRef({
    onPositionChange: options.onPositionChange,
    onDraggingChange: options.onDraggingChange,
  });
  callbacksRef.current = {
    onPositionChange: options.onPositionChange,
    onDraggingChange: options.onDraggingChange,
  };

  const [slider] = useState(() =>
    createCompareSlider({
      ...options,
      onPositionChange: (value) => callbacksRef.current.onPositionChange?.(value),
      onDraggingChange: (dragging) =>
        callbacksRef.current.onDraggingChange?.(dragging),
    }),
  );

  useIsomorphicLayoutEffect(() => {
    slider.setOptions({
      orientation: options.orientation,
      position: options.position,
      defaultPosition: options.defaultPosition,
      step: options.step,
      disabled: options.disabled,
      label: options.label,
      touchSlop: options.touchSlop,
      dragMode: options.dragMode,
      onPositionChange: (value) => callbacksRef.current.onPositionChange?.(value),
      onDraggingChange: (dragging) =>
        callbacksRef.current.onDraggingChange?.(dragging),
    });
  }, [
    slider,
    options.orientation,
    options.position,
    options.defaultPosition,
    options.step,
    options.disabled,
    options.label,
    options.touchSlop,
    options.dragMode,
  ]);

  const state = useSyncExternalStore(
    slider.subscribe,
    slider.getSnapshot,
    slider.getSnapshot,
  );

  const rootNodeRef = useRef<HTMLElement | null>(null);
  const handleNodeRef = useRef<HTMLElement | null>(null);
  const cleanRootRef = useRef<(() => void) | null>(null);
  const cleanHandleRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanRootRef.current?.();
      cleanRootRef.current = null;
      rootNodeRef.current = null;
      cleanHandleRef.current?.();
      cleanHandleRef.current = null;
      handleNodeRef.current = null;
    };
  }, [slider]);

  const rootRef = useCallback(
    (node: HTMLElement | null) => {
      if (node === rootNodeRef.current) return;
      cleanRootRef.current?.();
      rootNodeRef.current = node;
      cleanRootRef.current = node ? slider.bindRoot(node) : null;
    },
    [slider],
  );

  const handleRef = useCallback(
    (node: HTMLElement | null) => {
      if (node === handleNodeRef.current) return;
      cleanHandleRef.current?.();
      handleNodeRef.current = node;
      cleanHandleRef.current = node ? slider.bindHandle(node) : null;
    },
    [slider],
  );

  return useMemo(
    () => ({
      state,
      slider,
      rootRef,
      handleRef,
      setPosition: slider.setPosition,
      increment: slider.increment,
      decrement: slider.decrement,
      reset: slider.reset,
    }),
    [state, slider, rootRef, handleRef],
  );
}
