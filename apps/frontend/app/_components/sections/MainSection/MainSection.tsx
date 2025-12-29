"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";

import Container from "@/src/components/utils/Container/Container";
import Sculpture from "../../Sculpture/Sculpture";

import clsx from "clsx";
import styles from "./MainSection.module.scss";

export default function MainSection({ className }: BaseComponentProps) {
  return (
    <section className={clsx(styles.section, className)}>
      <Container className={styles.container}>
        <Sculpture className={styles.sculpture} />
      </Container>
    </section>
  );
}
