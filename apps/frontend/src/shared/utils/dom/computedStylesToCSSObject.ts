import type { CSSProperties } from "react";
import { VISUAL_STYLES } from "../../constants/styles";

export default function computedStylesToCSSObject(computedStyles: CSSStyleDeclaration) {
  const reactStyle: Record<string, string> = {};

  VISUAL_STYLES.forEach((prop) => {
    const value = computedStyles.getPropertyValue(prop);

    if (value) {
      const camelCaseProp = prop.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());
      reactStyle[camelCaseProp] = value;
    }
  });

  return reactStyle as CSSProperties;
}
