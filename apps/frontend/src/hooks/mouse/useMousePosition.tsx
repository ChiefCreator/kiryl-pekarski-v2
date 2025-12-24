import { createContext, useEffect, useRef, useState } from "react";
import useRequiredContext from "../common/useRequiredContext";

import type { MousePosition } from "../../shared/types/mouse";

const MousePositionContext = createContext<MousePosition>({ x: 0, y: 0 });

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function MousePositionProvider({ children }: ThemeProviderProps) {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  const frameId = useRef<number | null>(null);
  const lastEvent = useRef<MouseEvent | null>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      lastEvent.current = e;

      frameId.current ??= requestAnimationFrame(() => {
        if (lastEvent.current) {
          setPosition({
            x: lastEvent.current.clientX,
            y: lastEvent.current.clientY,
          });
        }

        frameId.current = null;
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);

      if (frameId.current !== null) {
        cancelAnimationFrame(frameId.current);
      }
    };
  }, []);

  return <MousePositionContext.Provider value={position}>{children}</MousePositionContext.Provider>;
}

export const useMousePosition = () => useRequiredContext<MousePosition>(MousePositionContext);
