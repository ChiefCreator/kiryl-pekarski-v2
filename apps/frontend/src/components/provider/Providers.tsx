"use client";

import { MousePositionProvider } from "../../hooks/mouse/useMousePosition";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <MousePositionProvider>{children}</MousePositionProvider>;
}
