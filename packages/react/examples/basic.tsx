import { Compare } from "@compair/react";
import { useState } from "react";

export function Example() {
  const [position, setPosition] = useState(50);

  return (
    <Compare.Root
      position={position}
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
      <Compare.Handle className="handle" />
    </Compare.Root>
  );
}
