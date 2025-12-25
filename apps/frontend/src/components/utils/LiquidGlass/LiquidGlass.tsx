"use client";

import type { WithBaseComponentProps } from "@/src/shared/types/base-component-props";
import type { LiquidGlassSettings } from "./types/liquid-glass.type";

import useComponentRef from "@/src/hooks/common/useComponentRef";
import useRelativeMousePosition from "@/src/hooks/mouse/useRelativeMousePosition";
import { useMemo, type RefObject } from "react";

import GlassContainer from "./components/GlassContainer/GlassContainer";

import clsx from "clsx";
import styles from "./LiquidGlass.module.scss";

type LiquidGlassProps = WithBaseComponentProps<
  {
    ref?: RefObject<HTMLDivElement | null>;
    children: React.ReactNode;
  } & Partial<LiquidGlassSettings>
>;

export default function LiquidGlass({
  className,
  ref: externalRef,
  children,
  displacementScale = 30,
  blurAmount = 1,
  saturation = 130,
  aberrationIntensity = 2,
  mode = "prominent",
  overlay = { enabled: true, mode: "dark" },
}: LiquidGlassProps) {
  const liquidGlassRef = useComponentRef<HTMLDivElement>(externalRef);
  const mousePosition = useRelativeMousePosition<HTMLDivElement>(liquidGlassRef);

  const dx = mousePosition.x - 50;
  const dy = mousePosition.y - 50;

  const angleRad = Math.atan2(dy, dx);
  const angleDeg = (angleRad * 180) / Math.PI;

  const size = useMemo(
    () => ({
      width: mousePosition.rect?.width ?? 0,
      height: mousePosition.rect?.height ?? 0,
    }),
    [mousePosition.rect],
  );

  return (
    <div className={clsx(styles.liquidGlass, className)} ref={liquidGlassRef}>
      <GlassContainer
        className={styles.glassContainer}
        displacementScale={displacementScale}
        blurAmount={blurAmount}
        saturation={saturation}
        aberrationIntensity={aberrationIntensity}
        size={size}
        mode={mode}
        overlay={overlay}>
        {children}
      </GlassContainer>

      <div className={styles.borderWrapper}>
        <span
          className={styles.border}
          style={{
            background: `linear-gradient(
              ${angleDeg}deg,
              rgba(255, 255, 255, 0.0) 0%,
              rgba(255, 255, 255, .5) 50%,
              rgba(255, 255, 255, 0.0) 100%
            )`,
          }}
        />
      </div>
    </div>
  );
}
