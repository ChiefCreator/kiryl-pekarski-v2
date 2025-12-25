import type { ReactNode } from "react";

export interface BaseComponentProps {
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
}

export interface BaseLayoutProps extends BaseComponentProps {
  children: ReactNode;
}

export type WithBaseComponentProps<T = object> = BaseComponentProps & T;

export type WithBaseLayoutProps<T = object> = BaseLayoutProps & T;
