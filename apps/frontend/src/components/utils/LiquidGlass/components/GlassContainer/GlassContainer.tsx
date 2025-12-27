import type { LiquidGlassSettings } from "../../types/liquid-glass.type";

import React, { memo, useEffect, useId, useState } from "react";

import GlassFilter from "../GlassFilter/GlassFilter";

import { generateShaderDisplacementMap } from "../../utils/generateShaderDisplacementMap";

import clsx from "clsx";
import styles from "./GlassContainer.module.scss";

type GlassContainerProps = React.PropsWithChildren<
  {
    className?: string;
    style?: React.CSSProperties;
    size: { width: number; height: number };
  } & LiquidGlassSettings
>;

export default memo(function GlassContainer({
  children,
  className,
  style,
  displacementScale,
  blurAmount,
  saturation,
  aberrationIntensity,
  size,
  mode,
  overlay,
}: GlassContainerProps) {
  const [shaderMapUrl, setShaderMapUrl] = useState<string | undefined>(undefined);

  const filterId = useId();
  const isFirefox = navigator.userAgent.toLowerCase().includes("firefox");

  const backdropStyle = {
    filter: isFirefox ? null : `url(#${filterId})`,
    backdropFilter: `blur(${blurAmount}px) saturate(${saturation}%)`,
  } as React.CSSProperties;

  const overlayStyle = {
    display: !overlay?.enabled ? "none" : "block",
    backgroundColor: overlay?.bgColor ?? (overlay?.mode === "dark" ? "#0f0f0fff" : "#f0f0f0"),
    opacity: overlay?.opacity ?? 0.3,
  } as React.CSSProperties;

  useEffect(() => {
    if (mode === "shader" && size.width > 0 && size.height > 0) {
      const url = generateShaderDisplacementMap(size.width, size.height);
      setShaderMapUrl(url);
    }
  }, [mode, size.height, size.width]);

  return (
    <div className={clsx(styles.glassContainer, className)} style={style}>
      <GlassFilter
        id={filterId}
        mode={mode}
        displacementScale={displacementScale}
        aberrationIntensity={aberrationIntensity}
        shaderMapUrl={shaderMapUrl}
      />

      <div className={styles.glass}>
        <span className={styles.glassDistortion} style={{ ...backdropStyle }} />
        <span className={styles.glassOverlay} style={{ ...overlayStyle }} data-gooey />

        <div className={styles.glassContent}>{children}</div>
      </div>
    </div>
  );
});
