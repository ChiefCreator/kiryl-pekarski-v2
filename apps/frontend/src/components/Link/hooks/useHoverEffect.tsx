import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

import { HOVER_EFFECTS_MAP } from "../hover-effects-map.config";
import type { LinkHoverEffect } from "../types/link.types";

gsap.registerPlugin(useGSAP, SplitText);

interface UseAnimateProps {
  effect?: LinkHoverEffect;
  ref: React.RefObject<HTMLElement | null>;
}

export default function useHoverEffect({ ref, effect }: UseAnimateProps) {
  const tl = useRef<gsap.core.Timeline>(null);

  const { contextSafe } = useGSAP(
    () => {
      if (!effect) return;

      tl.current = HOVER_EFFECTS_MAP[effect]({ ref });
    },
    { dependencies: [] },
  );

  const toggleTextAnimation = contextSafe(() => {
    if (!tl.current) return;

    if (tl.current.reversed()) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  });

  return { toggleTextAnimation };
}
