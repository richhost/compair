import { Compare } from "@compair/solid";
import { createSignal } from "solid-js";

export function Example() {
  const [position, setPosition] = createSignal(50);

  return (
    <Compare.Root
      position={position()}
      onPositionChange={setPosition}
      dragMode="auto"
      label="Before and after"
    >
      <Compare.Before>
        <img src="/before.jpg" alt="Before" draggable={false} />
      </Compare.Before>
      <Compare.After>
        <img src="/after.jpg" alt="After" draggable={false} />
      </Compare.After>
      <Compare.Handle class="handle" />
    </Compare.Root>
  );
}
