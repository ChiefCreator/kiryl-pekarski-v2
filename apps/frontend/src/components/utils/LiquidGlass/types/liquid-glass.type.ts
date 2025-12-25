import type { Mode } from "./mode.type";

export interface LiquidGlassSettings {
  displacementScale: number;
  blurAmount: number;
  saturation: number;
  aberrationIntensity: number;
  mode: Mode;
  overlay?: OverlaySettings;
}

export interface OverlaySettings {
  enabled?: boolean;
  mode?: "light" | "dark";
  bgColor?: string;
  opacity?: number;
}
