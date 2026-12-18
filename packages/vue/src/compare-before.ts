import { computed, defineComponent, h, type SlotsType, type VNode } from "vue";
import { useCompareContext } from "./context.js";

/** Headless container for the "before" comparison layer. */
export const CompareBefore = defineComponent({
  name: "CompareBefore",
  inheritAttrs: false,
  slots: Object as SlotsType<{
    default?: () => VNode[];
  }>,
  setup(_, { attrs, slots }) {
    const ctx = useCompareContext();
    const orientation = computed(() => ctx.state.value.orientation);
    const beforeAttrs = computed(() =>
      ctx.slider.getBeforeAttrs({
        ...ctx.slider.getSnapshot(),
        orientation: orientation.value,
      }),
    );

    return () => {
      return h(
        "div",
        {
          ...beforeAttrs.value,
          ...attrs,
          style: [beforeAttrs.value.style, attrs.style],
        },
        slots.default?.(),
      );
    };
  },
});
