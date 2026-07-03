"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";

import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";

import { useSculptureFlipOnScroll } from "@/app/_hooks/useSculptureFlipOnScroll";
import clsx from "clsx";
import styles from "./Sculpture.module.scss";

export default function Sculpture({ className }: BaseComponentProps) {
  const { itemRef } = useSculptureFlipOnScroll();

  return (
    <div className={clsx(styles.sculpture, className)} ref={itemRef}>
      <Canvas
        shadows
        gl={{
          toneMappingExposure: 1,
        }}>
        <Scene />
      </Canvas>
    </div>
  );
}
