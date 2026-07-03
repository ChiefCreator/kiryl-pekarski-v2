"use client";

import Sculpture from "@/app/_components/Sculpture/Sculpture";
import { useSculptureFlipOnScroll } from "@/app/_hooks/useSculptureFlipOnScroll";
import styles from "./SculptureWrapper.module.scss";

export default function SculptureWrapper() {
  const { sourceContainerRef } = useSculptureFlipOnScroll();

  return (
    <div className={styles.sculptureWrapper} ref={sourceContainerRef}>
      <Sculpture className={styles.sculpture} />
    </div>
  );
}
