"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";

import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";

import clsx from "clsx";
import styles from "./Sculpture.module.scss";

export default function Sculpture({ className }: BaseComponentProps) {
  return (
    <div className={clsx(styles.sculpture, className)}>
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
