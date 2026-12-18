import { createCompareSlider } from "@compair/core";

const root = document.querySelector<HTMLElement>("[data-compair-root]")!;
const handle = document.querySelector<HTMLElement>("[data-compair-handle]")!;

const slider = createCompareSlider({
  defaultPosition: 50,
  dragMode: "auto",
  onPositionChange: (pos) => console.log(pos),
});

slider.bindRoot(root);
slider.bindHandle(handle);
