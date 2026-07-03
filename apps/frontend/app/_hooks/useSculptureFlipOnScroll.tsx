"use client";

import type * as THREE from "three";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createContext, useRef, useState, type ReactNode, type RefObject } from "react";

import useRequiredContext from "@/src/hooks/common/useRequiredContext";

gsap.registerPlugin(ScrollTrigger, Flip);

interface SculptureFlipOnScrollProps {
  isItemInTarget: boolean;
  itemRef: RefObject<HTMLDivElement | null>;
  sourceContainerRef: RefObject<HTMLDivElement | null>;
  targetContainerRef: RefObject<HTMLDivElement | null>;
  sculptureModelRef: RefObject<THREE.Mesh | null>;
}

const SculptureFlipOnScrollContext = createContext<SculptureFlipOnScrollProps | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
}

export function SculptureFlipOnScrollProvider({ children }: ThemeProviderProps) {
  const [isItemInTarget, setIsItemInTarget] = useState(false);

  const itemRef = useRef<HTMLDivElement>(null);
  const sourceContainerRef = useRef<HTMLDivElement>(null);
  const targetContainerRef = useRef<HTMLDivElement>(null);
  const sculptureModelRef = useRef<THREE.Mesh>(null);

  useGSAP(
    () => {
      const item = itemRef.current;
      const sourceContainer = sourceContainerRef.current;
      const targetContainer = targetContainerRef.current;
      const sculptureModel = sculptureModelRef.current;

      if (!item || !sourceContainer || !targetContainer || !sculptureModel) return null;

      const sculptureTl = gsap.timeline({ paused: true, ease: "power3.out", duration: 1 }).to(sculptureModel.scale, {
        x: 0.2,
        y: 0.2,
        z: 0.2,
      });

      let flipState: Flip.FlipState | null = null;

      ScrollTrigger.create({
        trigger: "body",
        start: Math.round(window.innerHeight / 2),
        onEnter: () => {
          flipState = Flip.getState(item);
          setIsItemInTarget(true);

          targetContainer.append(item);

          sculptureTl.play();

          console.log("onEnter", flipState);
        },
        onLeaveBack: () => {
          flipState = Flip.getState(item);
          setIsItemInTarget(false);

          sourceContainerRef.current?.append(item);

          sculptureTl.reverse();

          console.log("onLeaveBack");
        },
      });

      gsap.ticker.add(() => {
        if (!flipState) return;

        Flip.from(flipState, {
          duration: 0.8,
          ease: "power3.out",
          absolute: true,
        });

        flipState = null;
      });
    },
    { dependencies: [sculptureModelRef.current] },
  );

  return (
    <SculptureFlipOnScrollContext.Provider
      value={{
        isItemInTarget,
        itemRef,
        sourceContainerRef,
        targetContainerRef,
        sculptureModelRef,
      }}>
      {children}
    </SculptureFlipOnScrollContext.Provider>
  );
}

export const useSculptureFlipOnScroll = () =>
  useRequiredContext<SculptureFlipOnScrollProps | null>(SculptureFlipOnScrollContext);
