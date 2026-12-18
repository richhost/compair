import type { CompareSliderState } from "@compair/core";
import { defineComponent, h, type SlotsType, type VNode } from "vue";
import { useCompareContext } from "./context.js";

/** Headless interactive slider handle (ARIA slider + keyboard navigation). */
export const CompareHandle = defineComponent({
  name: "CompareHandle",
  inheritAttrs: false,
  slots: Object as SlotsType<{
    default?: (props: { state: CompareSliderState }) => VNode[];
  }>,
  setup(_, { attrs, slots }) {
    const ctx = useCompareContext();

    return () => {
      const handleAttrs = ctx.slider.getHandleAttrs(ctx.state.value);
      return h(
        "div",
        {
          ...handleAttrs,
          ...attrs,
          ref: ctx.handleRef,
          style: [handleAttrs.style, attrs.style],
        },
        slots.default?.({ state: ctx.state.value }),
      );
    };
  },
});
