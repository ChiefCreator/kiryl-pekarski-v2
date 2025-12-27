import type { BaseComponentProps } from "@/src/shared/types/base-component-props";

import { AUTHOR } from "../../configs/author.config";

import clsx from "clsx";
import Link from "next/link";
import styles from "./Logo.module.scss";

interface LogoProps extends BaseComponentProps {
  isLink?: boolean;
  href?: string;
}

export default function Logo({ className, isLink = false, href }: LogoProps) {
  if (href) {
    isLink = true;
  }

  const content = <span className={styles.logoContent}>{AUTHOR.name}</span>;

  if (isLink) {
    return (
      <Link className={styles.logo} href={href ?? "./"}>
        {content}
      </Link>
    );
  }

  return <div className={clsx(styles.logo, className)}>{content}</div>;
}
