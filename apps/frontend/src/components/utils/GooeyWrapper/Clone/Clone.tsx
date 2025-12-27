"use client";

import type { WithBaseComponentProps } from "@/src/shared/types/base-component-props";
import computedStylesToCSSObject from "@/src/shared/utils/dom/computedStylesToCSSObject";
import type { Clone as CloneT } from "../types/clone.types";

import styles from "./Clone.module.scss";

type CloneProps = WithBaseComponentProps<CloneT>;

export default function Clone({ source, style }: CloneProps) {
  const clone = source.cloneNode() as HTMLElement;
  const computedStyle = getComputedStyle(source);

  const resStyle = Object.assign(computedStylesToCSSObject(computedStyle), style);

  return <div className={styles.clone} dangerouslySetInnerHTML={{ __html: clone.innerHTML }} style={resStyle} />;
}
