import type { Mode } from "./mode.type";

export interface LiquidGlassSettings {
  displacementScale: number;
  blurAmount: number;
  saturation: number;
  aberrationIntensity: number;
  mode: Mode;
}
