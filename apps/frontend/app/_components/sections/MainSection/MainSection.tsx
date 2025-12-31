"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";

import Container from "@/src/components/utils/Container/Container";
import Sculpture from "../../Sculpture/Sculpture";

import OverlayText from "@/src/components/text/OverlayText/OverlayText";
import { AUTHOR } from "@/src/configs/author.config";
import clsx from "clsx";
import styles from "./MainSection.module.scss";

export default function MainSection({ className }: BaseComponentProps) {
  const positionArr = AUTHOR.position.split(" ");

  return (
    <section className={clsx(styles.section, className)}>
      <Container className={styles.container}>
        <div className={styles.sculptureWrapper}>
          <Sculpture className={styles.sculpture} />
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>
            <span className={styles.titlePosition}>
              <OverlayText className={styles.titlePositionFirst}>{positionArr[0]}</OverlayText>
              <OverlayText className={styles.titlePositionSecond}>{positionArr[1]}</OverlayText>
            </span>
          </h1>
        </div>
      </Container>
    </section>
  );
}
