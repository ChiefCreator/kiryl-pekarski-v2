"use client";

import { useSculptureFlipOnScroll } from "@/app/_hooks/useSculptureFlipOnScroll";
import Link from "@/src/components/Link/Link";
import Logo from "@/src/components/Logo/Logo";
import Container from "@/src/components/utils/Container/Container";
import LiquidGlass from "@/src/components/utils/LiquidGlass/LiquidGlass";
import styles from "./Header.module.scss";
import { links } from "./links-map";

export default function Header() {
  const { targetContainerRef } = useSculptureFlipOnScroll();

  return (
    <header className={styles.header}>
      <Container className={styles.headerContainer}>
        <LiquidGlass blurAmount={0} className={styles.headerLiquidGlass}>
          <div className={styles.headerContent}>
            <Logo isLink={true} />

            <div className={styles.sculptureWrapper} ref={targetContainerRef} />

            <nav className={styles.nav}>
              {links.map(({ id, href, label }) => (
                <Link className={styles.link} key={id} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </LiquidGlass>
      </Container>
    </header>
  );
}
