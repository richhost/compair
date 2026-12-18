import {
  type CompareSliderState,
  type DragMode,
  type Orientation,
} from "@compair/core";
import { defineComponent, h, type PropType, type SlotsType, type VNode } from "vue";
import { provideCompareContext } from "./context.js";
import { useCompare } from "./use-compare.js";

/** Headless compare slider root container and context provider. */
export const CompareRoot = defineComponent({
  name: "CompareRoot",
  inheritAttrs: false,
  props: {
    orientation: {
      type: String as PropType<Orientation>,
      default: "horizontal",
    },
    position: {
      type: Number,
      default: undefined,
    },
    defaultPosition: {
      type: Number,
      default: 50,
    },
    step: {
      type: Number,
      default: 5,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: "Compare slider",
    },
    touchSlop: {
      type: Number,
      default: 8,
    },
    dragMode: {
      type: String as PropType<DragMode>,
      default: "auto",
    },
  },
  emits: {
    "update:position": (_value: number) => true,
    positionChange: (_value: number) => true,
    draggingChange: (_dragging: boolean) => true,
  },
  slots: Object as SlotsType<{
    default?: (props: { state: CompareSliderState }) => VNode[];
  }>,
  setup(props, { attrs, emit, slots }) {
    const ctx = useCompare(() => ({
      orientation: props.orientation,
      position: props.position,
      defaultPosition: props.defaultPosition,
      step: props.step,
      disabled: props.disabled,
      label: props.label,
      touchSlop: props.touchSlop,
      dragMode: props.dragMode,
      onPositionChange: (value) => {
        emit("update:position", value);
        emit("positionChange", value);
      },
      onDraggingChange: (dragging) => {
        emit("draggingChange", dragging);
      },
    }));

    provideCompareContext(ctx);

    return () => {
      const rootAttrs = ctx.slider.getRootAttrs(ctx.state.value);
      return h(
        "div",
        {
          ...rootAttrs,
          ...attrs,
          ref: ctx.rootRef,
          style: [rootAttrs.style, attrs.style],
        },
        slots.default?.({ state: ctx.state.value }),
      );
    };
  },
});
