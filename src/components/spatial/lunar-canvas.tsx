"use client";

import { Canvas } from "@react-three/fiber";
import * as THREE from "three";

type LunarCanvasProps = {
  className?: string;
};

function MoonMesh() {
  return (
    <mesh rotation={[0.08, -0.38, 0]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color="#c8c8c8" roughness={0.92} metalness={0.04} />
    </mesh>
  );
}

/**
 * Reserved spatial primitive. It is intentionally not mounted by V1 home:
 * the document prioritizes the lighter static-image lunar reveal.
 */
export default function LunarCanvas({ className }: LunarCanvasProps) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 2.8], fov: 40 }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[-3, 2, 4]} intensity={2.6} />
        <MoonMesh />
      </Canvas>
    </div>
  );
}
