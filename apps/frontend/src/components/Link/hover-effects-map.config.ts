import { splitChars } from "./hover-effects/splitChars";
import type { HoverEffectFn } from "./types/hover-effect.types";
import type { LinkHoverEffect } from "./types/link.types";

export const HOVER_EFFECTS_MAP: Record<LinkHoverEffect, HoverEffectFn> = {
  splitChars,
};
