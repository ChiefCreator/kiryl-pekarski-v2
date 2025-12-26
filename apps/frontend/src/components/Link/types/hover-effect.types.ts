export interface HoverEffectFnProps {
  ref: React.RefObject<HTMLElement | null>;
}

export type HoverEffectFn = (args: HoverEffectFnProps) => gsap.core.Timeline;
