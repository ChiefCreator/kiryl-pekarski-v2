import type { BaseLayoutProps } from "@/packages/shared/dist/types/base";
import clsx from "clsx";
import styles from "./Container.module.scss";

export default function Container({ className, children }: BaseLayoutProps) {
  return <div className={clsx(styles.container, className)}>{children}</div>;
}
