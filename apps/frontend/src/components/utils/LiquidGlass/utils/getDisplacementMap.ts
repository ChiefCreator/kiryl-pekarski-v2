import { DISPLACEMENT_MAPS } from "../configs/displacement-maps.config";
import type { Mode } from "../types/mode.type";

export function getDisplacementMap(mode: Mode, shaderMapUrl?: string) {
  if (mode === "shader") {
    return shaderMapUrl ?? DISPLACEMENT_MAPS.standard;
  }

  return DISPLACEMENT_MAPS[mode];
}
