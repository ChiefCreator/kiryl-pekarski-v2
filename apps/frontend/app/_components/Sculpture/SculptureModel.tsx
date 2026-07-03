"use client";

import type * as THREE from "three";
import type { GLTF } from "three/examples/jsm/Addons.js";

import { useSculptureFlipOnScroll } from "@/app/_hooks/useSculptureFlipOnScroll";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface SculptureModelProps {
  rotationSpeed?: number;
  rotationAngleLimit?: number;
}

type GLTFResult = GLTF & {
  nodes: {
    FBHead001: THREE.Mesh;
  };
};

useGLTF.preload("/3d/sculpture.glb");

export default function SculptureModel({
  rotationSpeed = 0.0004,
  rotationAngleLimit = Math.PI / 4,
}: SculptureModelProps) {
  const { nodes } = useGLTF("/3d/sculpture.glb") as unknown as GLTFResult;

  const { sculptureModelRef } = useSculptureFlipOnScroll();

  const headGeometry = nodes.FBHead001.geometry;

  useFrame(() => {
    const mesh = sculptureModelRef.current;
    if (!mesh) return null;

    const t = performance.now() * rotationSpeed;
    mesh.rotation.y = Math.sin(t) * rotationAngleLimit;
  });

  return (
    <mesh castShadow receiveShadow geometry={headGeometry} ref={sculptureModelRef}>
      <meshPhysicalMaterial
        metalness={1}
        roughness={0}
        clearcoat={1}
        clearcoatRoughness={0.05}
        transmission={1}
        thickness={10}
        ior={1.45}
        reflectivity={0.8}
      />
    </mesh>
  );
}
