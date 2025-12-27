"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";
import type { Clone as CloneT } from "./types/clone.types";

import clsx from "clsx";
import { useId, useLayoutEffect, useRef, useState } from "react";
import Clone from "./Clone/Clone";
import styles from "./GooeyWrapper.module.scss";

interface GooeyWrapperProps extends BaseComponentProps {
  enabled?: boolean;
  deviation?: number;
  alpha?: number;
  contentClassName?: string;
}

export default function GooeyWrapper({
  className,
  children,
  enabled = true,
  deviation = 10,
  alpha = 0.3,
  contentClassName,
}: GooeyWrapperProps) {
  const filterId = useId();

  const rootRef = useRef<HTMLDivElement>(null);
  const gooeyRef = useRef<HTMLDivElement>(null);
  const [clones, setClones] = useState<CloneT[]>([]);

  useLayoutEffect(() => {
    const setAllClones = () => {
      if (!enabled) return;

      const root = rootRef.current;

      if (!root) return;

      const elements = Array.from(root.querySelectorAll(`[data-gooey]`));
      const rootRect = root.getBoundingClientRect();

      const nextClones: CloneT[] = elements.map((el) => {
        const rect = el.getBoundingClientRect();

        return {
          source: el as HTMLElement,
          style: {
            top: rect.top - rootRect.top,
            left: rect.left - rootRect.left,
            width: rect.width,
            height: rect.height,
          },
        };
      });

      setClones(nextClones);
    };

    setAllClones();
  }, [enabled, setClones]);

  if (!enabled) return children;

  return (
    <div className={clsx(styles.gooeyWrapper, className)} ref={rootRef}>
      <div className={clsx(styles.content, contentClassName)}>{children}</div>

      <svg className={styles.svg}>
        <filter id={filterId}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={deviation} result="BLUR" />

          <feColorMatrix
            in="BLUR"
            values="
        			1 0 0 0 0
        			0 1 0 0 0
        			0 0 1 0 0
        			0 0 0 20 -10
        		"
            result="GOOEY"
          />

          <feComponentTransfer in="GOOEY" result="ALPHA_TRANSFORM">
            <feFuncA type="linear" slope={alpha} />
          </feComponentTransfer>

          <feComposite in="ALPHA_TRANSFORM" in2="SourceAlpha" operator="out" />
        </filter>
      </svg>

      <div className={styles.gooey} style={{ filter: `url("#${filterId}")` }} ref={gooeyRef}>
        {clones.map(({ style, source }, i) => {
          return <Clone key={i} source={source} style={style} />;
        })}
      </div>
    </div>
  );
}
