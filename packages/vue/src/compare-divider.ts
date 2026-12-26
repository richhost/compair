import { computed, defineComponent, h, type SlotsType, type VNode } from "vue";
import { useCompareContext } from "./context.js";

/** Headless decorative split divider aligned to the unclamped `--position`. */
export const CompareDivider = defineComponent({
  name: "CompareDivider",
  inheritAttrs: false,
  slots: Object as SlotsType<{
    default?: () => VNode[];
  }>,
  setup(_, { attrs, slots }) {
    const ctx = useCompareContext();
    const dividerAttrs = computed(() =>
      ctx.slider.getDividerAttrs(ctx.state.value),
    );

    return () => {
      return h(
        "div",
        {
          ...dividerAttrs.value,
          ...attrs,
          style: [dividerAttrs.value.style, attrs.style],
        },
        slots.default?.(),
      );
    };
  },
});
