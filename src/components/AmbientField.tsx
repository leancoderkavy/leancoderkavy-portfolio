"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const worldStops: Record<string, number> = {
  hero: 0,
  work: 1,
  archive: 2,
  experience: 3,
  about: 4,
  contact: 5,
};

function GalleryFrame({
  z,
  scale = 1,
  accent = false,
}: {
  z: number;
  scale?: number;
  accent?: boolean;
}) {
  const color = accent ? "#c7ff38" : "#777a73";
  return (
    <group position={[0, 0, z]} scale={scale}>
      <mesh position={[-4.9, 0, 0]}>
        <boxGeometry args={[0.08, 7.2, 0.08]} />
        <meshBasicMaterial color={color} transparent opacity={accent ? 0.34 : 0.16} />
      </mesh>
      <mesh position={[4.9, 0, 0]}>
        <boxGeometry args={[0.08, 7.2, 0.08]} />
        <meshBasicMaterial color={color} transparent opacity={accent ? 0.34 : 0.16} />
      </mesh>
      <mesh position={[0, 3.55, 0]}>
        <boxGeometry args={[9.88, 0.08, 0.08]} />
        <meshBasicMaterial color={color} transparent opacity={accent ? 0.28 : 0.13} />
      </mesh>
      <mesh position={[0, -3.55, 0]}>
        <boxGeometry args={[9.88, 0.08, 0.08]} />
        <meshBasicMaterial color={color} transparent opacity={accent ? 0.2 : 0.09} />
      </mesh>
    </group>
  );
}

function Exhibit({
  position,
  rotation,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <boxGeometry args={[1.7, 2.2, 0.42]} />
        <meshStandardMaterial
          color="#111310"
          metalness={0.88}
          roughness={0.34}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh position={[0, 0, 0.225]}>
        <boxGeometry args={[1.34, 1.78, 0.025]} />
        <meshBasicMaterial color="#c7ff38" wireframe transparent opacity={0.26} />
      </mesh>
      <mesh position={[0, -1.34, 0]}>
        <boxGeometry args={[2.1, 0.12, 1.2]} />
        <meshStandardMaterial color="#151713" metalness={0.72} roughness={0.5} />
      </mesh>
    </group>
  );
}

function ParallaxGallery({ world }: { world: string }) {
  const gallery = useRef<THREE.Group>(null);
  const foreground = useRef<THREE.Group>(null);
  const midground = useRef<THREE.Group>(null);
  const signalMaterial = useRef<THREE.PointsMaterial>(null);
  const { camera } = useThree();

  const signalPositions = useMemo(() => {
    const positions = new Float32Array(110 * 3);
    for (let index = 0; index < 110; index += 1) {
      positions[index * 3] = ((index * 43) % 101) / 7.5 - 6.7;
      positions[index * 3 + 1] = ((index * 67) % 97) / 12 - 4;
      positions[index * 3 + 2] = -((index * 29) % 170) / 12 + 3;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (!gallery.current || !foreground.current || !midground.current) return;
    const fullScroll = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
    const stop = worldStops[world] ?? 0;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    const targetCameraX = pointerX * 0.8 + Math.sin(stop * 1.4) * 1.15;
    const targetCameraY = pointerY * 0.46 + 0.15 - fullScroll * 0.9;
    const targetCameraZ = 7.8 - fullScroll * 1.7;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCameraX, 2.8, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCameraY, 2.8, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCameraZ, 2.4, delta);
    camera.lookAt(pointerX * 0.22, pointerY * 0.12, -2.8 - fullScroll * 2);

    gallery.current.position.x = THREE.MathUtils.damp(
      gallery.current.position.x,
      -pointerX * 0.34 + Math.cos(stop * 1.1) * 0.42,
      2.4,
      delta,
    );
    gallery.current.position.z = THREE.MathUtils.damp(
      gallery.current.position.z,
      stop * 0.68 + fullScroll * 2.8,
      2.2,
      delta,
    );
    midground.current.position.x = THREE.MathUtils.damp(midground.current.position.x, pointerX * -0.65, 3, delta);
    midground.current.position.y = THREE.MathUtils.damp(midground.current.position.y, pointerY * 0.34, 3, delta);
    foreground.current.position.x = THREE.MathUtils.damp(foreground.current.position.x, pointerX * -1.25, 3.2, delta);
    foreground.current.position.y = THREE.MathUtils.damp(foreground.current.position.y, pointerY * 0.72, 3.2, delta);
    foreground.current.rotation.z = THREE.MathUtils.damp(
      foreground.current.rotation.z,
      pointerX * -0.018,
      2.2,
      delta,
    );
  });

  return (
    <>
      <fog attach="fog" args={["#080908", 7, 22]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[4, 6, 5]} color="#dce9b7" intensity={1.15} />
      <pointLight position={[3.8, 1, -1]} color="#c7ff38" intensity={2.4} distance={9} />

      <group ref={gallery}>
        <gridHelper
          args={[36, 36, "#42473b", "#20231e"]}
          position={[0, -3.5, -5]}
          rotation={[0, 0, 0]}
        />
        <group rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -10]}>
          <gridHelper args={[24, 24, "#30342c", "#181a17"]} />
        </group>

        {[-12, -8, -4, 0, 4].map((z, index) => (
          <GalleryFrame key={z} z={z} scale={1 - index * 0.025} accent={index === 3} />
        ))}

        <group ref={midground}>
          <Exhibit position={[4.1, -1.1, -1.4]} rotation={[0.04, -0.38, 0]} scale={1.15} />
          <Exhibit position={[-4.4, 0.4, -4.8]} rotation={[-0.04, 0.48, 0]} scale={0.88} />
          <Exhibit position={[3.2, 1.2, -8]} rotation={[0.08, -0.3, 0]} scale={0.72} />
        </group>

        <group ref={foreground}>
          <mesh position={[-5.25, 0, 1.4]} rotation={[0, -0.12, 0]}>
            <boxGeometry args={[0.5, 8.5, 1.6]} />
            <meshStandardMaterial color="#10120f" metalness={0.82} roughness={0.46} />
          </mesh>
          <mesh position={[5.35, 0, 0.8]} rotation={[0, 0.1, 0]}>
            <boxGeometry args={[0.62, 8.5, 2.2]} />
            <meshStandardMaterial color="#10120f" metalness={0.82} roughness={0.46} />
          </mesh>
        </group>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[signalPositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            ref={signalMaterial}
            color="#c7ff38"
            size={0.035}
            transparent
            opacity={0.55}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </>
  );
}

export function AmbientField({ world }: { world: string }) {
  return (
    <div className="ambient-field ambient-field--gallery is-active" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.15, 7.8], fov: 50 }}
        dpr={1}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        style={{ width: "100vw", height: "100vh" }}
        onCreated={({ gl, camera }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.2));
          gl.setSize(window.innerWidth, window.innerHeight, false);
          if (camera instanceof THREE.PerspectiveCamera) {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
          }
        }}
      >
        <ParallaxGallery world={world} />
      </Canvas>
    </div>
  );
}
