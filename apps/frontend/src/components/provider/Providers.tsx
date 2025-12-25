"use client";

import { MousePositionProvider } from "@/src/hooks/mouse/useMousePosition";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <MousePositionProvider>{children}</MousePositionProvider>;
}
