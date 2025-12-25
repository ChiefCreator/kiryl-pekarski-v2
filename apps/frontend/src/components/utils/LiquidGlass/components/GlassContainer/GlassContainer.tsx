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
}: GlassContainerProps) {
  const [shaderMapUrl, setShaderMapUrl] = useState<string | undefined>(undefined);

  const filterId = useId();
  const isFirefox = navigator.userAgent.toLowerCase().includes("firefox");

  const backdropStyle = {
    filter: isFirefox ? null : `url(#${filterId})`,
    backdropFilter: `blur(${blurAmount}px) saturate(${saturation}%)`,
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

        <div className={styles.glassContent}>{children}</div>
      </div>
    </div>
  );
});
