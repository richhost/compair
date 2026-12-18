import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ForwardedRef,
} from "react";

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function toCamelCase(key: string): string {
  if (key.startsWith("--")) return key;
  return key.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
}

/** Converts a CSS string from `@compair/core` into a React `CSSProperties` object. */
export function parseStyleString(css: string): CSSProperties {
  const result: Record<string, string> = {};
  for (const decl of css.split(";")) {
    const trimmed = decl.trim();
    if (!trimmed) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;
    const prop = trimmed.slice(0, colonIdx).trim();
    const val = trimmed.slice(colonIdx + 1).trim();
    if (!prop || !val) continue;
    result[toCamelCase(prop)] = val;
  }
  return result as CSSProperties;
}

/** Merges base CSS string from core with optional user React `CSSProperties`. */
export function mergeReactStyle(
  baseCss: string,
  userStyle?: CSSProperties,
): CSSProperties {
  const base = parseStyleString(baseCss);
  if (!userStyle) return base;
  return { ...base, ...userStyle };
}

function assignRef<T>(ref: ForwardedRef<T> | undefined, value: T | null) {
  if (!ref) return;
  if (typeof ref === "function") {
    ref(value);
  } else {
    ref.current = value;
  }
}

/** Composes an internal callback ref with a forwarded React ref without detaching on re-render. */
export function useComposedRef<T>(
  internalRef: (node: T | null) => void,
  forwardedRef: ForwardedRef<T> | undefined,
): (node: T | null) => void {
  const nodeRef = useRef<T | null>(null);
  const forwardedRefLatest = useRef(forwardedRef);
  const prevForwardedRef = useRef(forwardedRef);
  forwardedRefLatest.current = forwardedRef;

  useIsomorphicLayoutEffect(() => {
    const prev = prevForwardedRef.current;
    if (prev !== forwardedRef) {
      assignRef(prev, null);
      assignRef(forwardedRef, nodeRef.current);
      prevForwardedRef.current = forwardedRef;
    }
  }, [forwardedRef]);

  return useCallback(
    (node: T | null) => {
      nodeRef.current = node;
      internalRef(node);
      assignRef(forwardedRefLatest.current, node);
    },
    [internalRef],
  );
}
