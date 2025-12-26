"use client";

import type { BaseComponentProps } from "@/src/shared/types/base-component-props";
import type { LinkHoverEffect, LinkVariant } from "./types/link.types";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import useHoverEffect from "./hooks/useHoverEffect";

import NextLink from "next/link";

import clsx from "clsx";
import styles from "./Link.module.scss";

gsap.registerPlugin(useGSAP, SplitText);

interface LinkProps extends BaseComponentProps {
  href: string;
  children: string;
  variant?: LinkVariant;
  hoverEffect?: LinkHoverEffect;
}

export default function Link({
  className,
  href,
  children,
  variant = "primary",
  hoverEffect = "splitChars",
}: LinkProps) {
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const { toggleTextAnimation } = useHoverEffect({ ref: linkRef, effect: hoverEffect });

  return (
    <NextLink
      className={clsx(styles.link, className)}
      data-variant={variant}
      href={href}
      ref={linkRef}
      onMouseEnter={toggleTextAnimation}
      onMouseLeave={toggleTextAnimation}>
      <div className={styles.wrapper}>{children}</div>
    </NextLink>
  );
}
