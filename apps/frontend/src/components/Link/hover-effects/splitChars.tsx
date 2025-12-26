import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

import { useGSAP } from "@gsap/react";
import styles from "./../Link.module.scss";

gsap.registerPlugin(useGSAP, SplitText);

interface SplitCharsProps {
  ref: React.RefObject<HTMLElement | null>;
}

export function splitChars({ ref }: SplitCharsProps) {
  const split = new SplitText(ref.current, {
    type: "words,chars",
    charsClass: styles.char,
    wordsClass: styles.word,
  });

  split.chars.forEach((char) => {
    const charEl = char as HTMLElement;
    charEl.dataset.char = charEl.textContent;
  });

  return gsap.timeline({ paused: true, reversed: true }).to(split.chars, {
    yPercent: -100,
    duration: 0.3,
    ease: "power2.out",
    stagger: {
      each: 0.02,
      from: "start",
    },
  });
}
