"use client";

import * as THREE from "three";

import { Center, Environment, PerspectiveCamera, PresentationControls, useTexture } from "@react-three/drei";

import SculptureModel from "./SculptureModel";

export default function Scene() {
  const texture = useTexture("./images/textures/main-texture-light.jpg");

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5.2]} />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} castShadow />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} />

      <Environment background={false} blur={0} environmentIntensity={0.5}>
        <mesh scale={50}>
          <sphereGeometry />
          <meshBasicMaterial side={THREE.DoubleSide} map={texture} />
        </mesh>
      </Environment>

      <PresentationControls
        enabled={true}
        global={false}
        cursor={true}
        snap={true}
        speed={1}
        zoom={1}
        rotation={[0, 0, 0]}
        polar={[-Math.PI / 6, Math.PI / 6]}
        azimuth={[-Infinity, Infinity]}>
        <Center>
          <SculptureModel />
        </Center>
      </PresentationControls>
    </>
  );
}
