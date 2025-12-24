import type { RefObject } from "react";
import { useLayoutEffect, useMemo, useState } from "react";
import { useMousePosition } from "./useMousePosition";

export default function useRelativeMousePosition<T extends HTMLElement>(ref?: RefObject<T | null>) {
  const mouse = useMousePosition();
  const [rect, setRect] = useState<DOMRect | null>(null);

  useLayoutEffect(() => {
    if (!ref?.current) return;

    const updateRect = () => {
      if (ref.current) {
        setRect(ref.current.getBoundingClientRect());
      }
    };

    updateRect();

    const observer = new ResizeObserver(updateRect);
    observer.observe(ref.current);

    window.addEventListener("scroll", updateRect, true);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateRect, true);
    };
  }, [ref]);

  return useMemo(() => {
    if (!rect) return { x: 0, y: 0 };

    return {
      x: Math.min(Math.max(((mouse.x - rect.left) / rect.width) * 100, 0), 100),
      y: Math.min(Math.max(((mouse.y - rect.top) / rect.height) * 100, 0), 100),
      rect,
    };
  }, [mouse.x, mouse.y, rect]);
}
