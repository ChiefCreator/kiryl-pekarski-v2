import { useRef, type RefObject } from "react";

export default function useComponentRef<T extends HTMLElement>(externalRef?: RefObject<T | null>) {
  const internalRef = useRef<T | null>(null);

  return externalRef ?? internalRef;
}
