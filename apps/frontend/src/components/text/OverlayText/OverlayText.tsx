"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";

import clsx from "clsx";
import styles from "./OverlayText.module.scss";

interface OverlayTextProps extends BaseComponentProps {
  children?: string;
  enable?: boolean;
}

export default function OverlayText({ className, children, enable = true }: OverlayTextProps) {
  if (!enable) {
    return <span className={clsx(styles.overlayText, styles.overlayTextDisable, className)}>{children}</span>;
  }

  return (
    <span className={clsx(styles.overlayText, className)} data-content={children}>
      <span className={clsx(styles.content, styles.contentBehind)} aria-hidden>
        {children}
      </span>
      <span className={clsx(styles.content, styles.contentFrontend)}>{children}</span>
    </span>
  );
}
