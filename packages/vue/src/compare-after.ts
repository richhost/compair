import { computed, defineComponent, h, type SlotsType, type VNode } from "vue";
import { useCompareContext } from "./context.js";

/** Headless container for the "after" comparison layer. */
export const CompareAfter = defineComponent({
  name: "CompareAfter",
  inheritAttrs: false,
  slots: Object as SlotsType<{
    default?: () => VNode[];
  }>,
  setup(_, { attrs, slots }) {
    const ctx = useCompareContext();
    const orientation = computed(() => ctx.state.value.orientation);
    const afterAttrs = computed(() =>
      ctx.slider.getAfterAttrs({
        ...ctx.slider.getSnapshot(),
        orientation: orientation.value,
      }),
    );

    return () => {
      return h(
        "div",
        {
          ...afterAttrs.value,
          ...attrs,
          style: [afterAttrs.value.style, attrs.style],
        },
        slots.default?.(),
      );
    };
  },
});
