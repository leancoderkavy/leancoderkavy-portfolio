import { Float, Line, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import * as THREE from "three";

const acid = "#c7ff4a";
const violet = "#7867b8";
const steel = "#14191f";
const darkSteel = "#090c10";
const copper = "#8d5c3b";

type MoveInput = { x: number; z: number };

function CourierRobot({
  playing,
  moveInput,
  onProximityChange,
  onActivate,
}: {
  playing: boolean;
  moveInput: MoveInput;
  onProximityChange?: (near: boolean) => void;
  onActivate?: () => void;
}) {
  const root = useRef<Group>(null);
  const wheelLeft = useRef<Mesh>(null);
  const wheelRight = useRef<Mesh>(null);
  const keys = useRef(new Set<string>());
  const nearMachine = useRef(false);
  const { camera } = useThree();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (
        playing
        && ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)
      ) {
        event.preventDefault();
        window.scrollTo(0, 0);
      }
      keys.current.add(key);
      if (root.current && !event.repeat) {
        const step = 0.16;
        if (key === "a" || key === "arrowleft") root.current.position.x = Math.max(-3.3, root.current.position.x - step);
        if (key === "d" || key === "arrowright") root.current.position.x = Math.min(3.8, root.current.position.x + step);
        if (key === "w" || key === "arrowup") root.current.position.z = Math.max(-2.5, root.current.position.z - step);
        if (key === "s" || key === "arrowdown") root.current.position.z = Math.min(3, root.current.position.z + step);
      }
      if (nearMachine.current && (event.key === "e" || event.key === "Enter")) onActivate?.();
    };
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase());
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [onActivate, playing]);

  useFrame(({ clock }, delta) => {
    if (!root.current) return;

    const intro = Math.min(1, clock.elapsedTime / 3.2);
    if (!playing) {
      const eased = 1 - Math.pow(1 - intro, 3);
      camera.position.lerpVectors(
        new THREE.Vector3(7.8, 5.1, 12.8),
        new THREE.Vector3(0.8, 1.7, 9.2),
        eased,
      );
      camera.lookAt(0.65, 0.1, 0);
      root.current.position.y = -0.52 + Math.sin(clock.elapsedTime * 1.8) * 0.025;
      return;
    }

    const keyboardX = Number(keys.current.has("d") || keys.current.has("arrowright"))
      - Number(keys.current.has("a") || keys.current.has("arrowleft"));
    const keyboardZ = Number(keys.current.has("s") || keys.current.has("arrowdown"))
      - Number(keys.current.has("w") || keys.current.has("arrowup"));
    const dx = THREE.MathUtils.clamp(keyboardX + moveInput.x, -1, 1);
    const dz = THREE.MathUtils.clamp(keyboardZ + moveInput.z, -1, 1);
    const moving = Math.abs(dx) + Math.abs(dz) > 0.05;

    if (moving) {
      const length = Math.hypot(dx, dz) || 1;
      root.current.position.x = THREE.MathUtils.clamp(root.current.position.x + (dx / length) * delta * 2.25, -3.3, 3.8);
      root.current.position.z = THREE.MathUtils.clamp(root.current.position.z + (dz / length) * delta * 2.25, -2.5, 3);
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, Math.atan2(dx, dz), Math.min(1, delta * 9));
      if (wheelLeft.current) wheelLeft.current.rotation.x -= delta * 8;
      if (wheelRight.current) wheelRight.current.rotation.x -= delta * 8;
    }

    root.current.position.y = -0.52 + Math.sin(clock.elapsedTime * 4.2) * (moving ? 0.035 : 0.014);
    const follow = new THREE.Vector3(
      root.current.position.x + 4.5,
      root.current.position.y + 3.35,
      root.current.position.z + 5.6,
    );
    camera.position.lerp(follow, Math.min(1, delta * 2.6));
    camera.lookAt(root.current.position.x - 0.4, root.current.position.y + 0.2, root.current.position.z - 0.4);

    const distance = Math.hypot(root.current.position.x + 0.8, root.current.position.z - 0.25);
    const nextNear = distance < 2.15;
    if (nextNear !== nearMachine.current) {
      nearMachine.current = nextNear;
      onProximityChange?.(nextNear);
    }
  });

  return (
    <group ref={root} position={[2.4, -0.52, 2.55]} scale={0.62}>
      <RoundedBox args={[0.76, 0.5, 0.9]} radius={0.16} position={[0, 0.46, 0]}>
        <meshStandardMaterial color="#20262c" metalness={0.72} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.62, 0.28, 0.08]} radius={0.09} position={[0, 0.52, 0.46]}>
        <meshStandardMaterial color="#05070a" emissive="#101b10" emissiveIntensity={0.8} />
      </RoundedBox>
      {[-0.17, 0.17].map((x) => (
        <mesh key={x} position={[x, 0.53, 0.515]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={acid} />
        </mesh>
      ))}
      <mesh ref={wheelLeft} position={[-0.42, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.13, 16]} />
        <meshStandardMaterial color="#090b0d" metalness={0.6} roughness={0.55} />
      </mesh>
      <mesh ref={wheelRight} position={[0.42, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.13, 16]} />
        <meshStandardMaterial color="#090b0d" metalness={0.6} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.82, -0.05]}>
        <cylinderGeometry args={[0.025, 0.025, 0.35, 8]} />
        <meshStandardMaterial color={copper} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.02, -0.05]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color={acid} emissive={acid} emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function EditingEngine({ active }: { active: boolean }) {
  const root = useRef<Group>(null);
  const playhead = useRef<Mesh>(null);
  const reel = useRef<Group>(null);
  const clips = useMemo(
    () =>
      Array.from({ length: 15 }, (_, index) => ({
        x: -2.1 + (index % 5) * 0.9,
        z: -0.55 + Math.floor(index / 5) * 0.5,
        width: 0.52 + ((index * 3) % 4) * 0.08,
      })),
    [],
  );

  useFrame(({ clock }, delta) => {
    if (!root.current) return;
    const energy = active ? 1 : 0;
    root.current.position.y = Math.sin(clock.elapsedTime * (active ? 1.1 : 0.55)) * 0.035;
    root.current.scale.lerp(new THREE.Vector3(1, active ? 1.035 : 1, 1), Math.min(1, delta * 4));
    if (playhead.current) {
      playhead.current.position.x = active
        ? Math.sin(clock.elapsedTime * 0.85) * 1.9
        : THREE.MathUtils.lerp(playhead.current.position.x, 0.3, delta * 2);
    }
    if (reel.current) reel.current.rotation.y += delta * (0.18 + energy * 1.5);
  });

  return (
    <group ref={root} position={[-0.8, -0.62, 0.25]} rotation={[-0.12, 0.08, 0]}>
      <RoundedBox args={[5.1, 0.34, 2.15]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color={darkSteel} metalness={0.9} roughness={0.24} />
      </RoundedBox>
      <RoundedBox args={[4.84, 0.12, 1.78]} radius={0.05} position={[0, 0.23, 0]}>
        <meshStandardMaterial color="#10161c" metalness={0.66} roughness={0.28} />
      </RoundedBox>
      <group ref={reel} position={[-2.16, 0.47, -0.77]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.055, 10, 24]} />
          <meshStandardMaterial color={copper} metalness={0.92} roughness={0.24} />
        </mesh>
        {[0, 1, 2].map((index) => (
          <mesh key={index} rotation={[Math.PI / 2, 0, (index * Math.PI) / 3]}>
            <boxGeometry args={[0.38, 0.045, 0.045]} />
            <meshStandardMaterial color="#8c969d" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>
      {clips.map((clip, index) => (
        <RoundedBox
          key={index}
          args={[clip.width, 0.08, 0.27]}
          radius={0.035}
          position={[clip.x, 0.35, clip.z]}
        >
          <meshStandardMaterial
            color={index % 4 === 0 ? violet : acid}
            emissive={index % 4 === 0 ? violet : acid}
            emissiveIntensity={active ? 0.85 : 0.1}
            metalness={0.18}
            roughness={0.38}
          />
        </RoundedBox>
      ))}
      <mesh ref={playhead} position={[0.3, 0.48, 0]}>
        <boxGeometry args={[0.025, 0.4, 1.75]} />
        <meshBasicMaterial color={active ? "#efffc8" : acid} />
      </mesh>
      {[-1.9, -0.95, 0, 0.95, 1.9].map((x, index) => (
        <group key={x} position={[x, 0.17, 1.22]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.18, 0.24, 16]} />
            <meshStandardMaterial color={steel} metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.03, 12]} />
            <meshStandardMaterial
              color={index % 2 ? violet : acid}
              emissive={index % 2 ? violet : acid}
              emissiveIntensity={active ? 1.2 : 0.12}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function AgentCore({ active }: { active: boolean }) {
  const root = useRef<Group>(null);
  const halo = useRef<Mesh>(null);
  useFrame(({ clock, pointer }, delta) => {
    if (!root.current) return;
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, pointer.x * 0.18, 0.04);
    root.current.position.y = 1.02 + Math.sin(clock.elapsedTime * (active ? 1.8 : 1.1)) * 0.08;
    root.current.scale.lerp(
      new THREE.Vector3(active ? 1.09 : 1, active ? 1.09 : 1, active ? 1.09 : 1),
      Math.min(1, delta * 4),
    );
    if (halo.current) halo.current.rotation.z += delta * (active ? 1.25 : 0.18);
  });

  const ports: [number, number, number][] = [
    [-1.2, 1.35, -0.2],
    [-0.6, 2.15, -0.1],
    [0.8, 2.12, -0.1],
    [1.35, 1.25, -0.2],
  ];

  return (
    <group ref={root} position={[0.5, 1, -0.3]}>
      <mesh ref={halo} position={[0, 0.05, -0.15]}>
        <torusGeometry args={[0.78, 0.025, 8, 48]} />
        <meshStandardMaterial color={violet} emissive={violet} emissiveIntensity={active ? 2 : 0.15} />
      </mesh>
      {ports.map((point, index) => (
        <Line
          key={index}
          points={[[0, 0, 0], point]}
          color={index % 2 ? violet : acid}
          transparent
          opacity={active ? 0.95 : 0.2}
          lineWidth={active ? 1.35 : 0.65}
        />
      ))}
      <Float speed={active ? 2.1 : 1.2} rotationIntensity={0.06} floatIntensity={0.12}>
        <RoundedBox args={[1.08, 1.15, 0.72]} radius={0.24} smoothness={6}>
          <meshStandardMaterial color={steel} metalness={0.78} roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[0.7, 0.5, 0.08]} radius={0.16} position={[0, 0.08, 0.39]}>
          <meshStandardMaterial color="#05070a" emissive="#07110a" emissiveIntensity={0.8} />
        </RoundedBox>
        {[-0.19, 0.19].map((x) => (
          <mesh key={x} position={[x, 0.1, 0.45]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={active ? "#ffffff" : acid} />
          </mesh>
        ))}
      </Float>
      {ports.map((point, index) => (
        <RoundedBox key={index} args={[0.43, 0.34, 0.16]} radius={0.06} position={point}>
          <meshStandardMaterial
            color={darkSteel}
            emissive={index % 2 ? violet : acid}
            emissiveIntensity={active ? 0.6 : 0.04}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

function MarketObservatory({ active }: { active: boolean }) {
  const root = useRef<Group>(null);
  const scanner = useRef<Group>(null);
  const heights = useMemo(() => [0.42, 0.72, 0.54, 1.05, 0.66, 1.26, 0.9, 1.42], []);

  useFrame(({ clock }, delta) => {
    if (root.current) {
      root.current.rotation.y = Math.sin(clock.elapsedTime * 0.24) * 0.05;
      root.current.scale.lerp(new THREE.Vector3(active ? 1.06 : 1, active ? 1.06 : 1, active ? 1.06 : 1), delta * 3);
    }
    if (scanner.current) scanner.current.rotation.y += delta * (active ? 1.1 : 0.12);
  });

  return (
    <group ref={root} position={[3.15, -0.25, -1]}>
      <mesh>
        <cylinderGeometry args={[1.22, 1.36, 0.42, 32]} />
        <meshStandardMaterial color={darkSteel} metalness={0.94} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <torusGeometry args={[1.08, 0.045, 8, 40]} />
        <meshStandardMaterial color={copper} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[1.03, 1.03, 1.72, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#17251b"
          transparent
          opacity={0.18}
          transmission={0.35}
          roughness={0.12}
          metalness={0.2}
        />
      </mesh>
      <group ref={scanner} position={[0, 1.05, 0]}>
        <Line points={[[-0.92, 0, 0], [0.92, 0, 0]]} color={acid} opacity={active ? 0.9 : 0.18} transparent />
        <mesh position={[0.88, 0, 0]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshBasicMaterial color={acid} />
        </mesh>
      </group>
      <mesh position={[0, 1.88, 0]}>
        <cylinderGeometry args={[1.18, 1.06, 0.22, 32]} />
        <meshStandardMaterial color={steel} metalness={0.92} roughness={0.2} />
      </mesh>
      {heights.map((height, index) => {
        const angle = (index / heights.length) * Math.PI * 1.5 - 2.35;
        return (
          <mesh key={index} position={[Math.cos(angle) * 0.62, 0.17 + height / 2, Math.sin(angle) * 0.62]}>
            <boxGeometry args={[0.14, height, 0.14]} />
            <meshStandardMaterial
              color={index % 4 === 0 ? violet : acid}
              emissive={index % 4 === 0 ? violet : acid}
              emissiveIntensity={active ? 0.95 : 0.1}
              roughness={0.32}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function DeviceDock({ active }: { active: boolean }) {
  const root = useRef<Group>(null);
  const packet = useRef<Mesh>(null);
  useFrame(({ clock }, delta) => {
    if (root.current) {
      root.current.rotation.z = THREE.MathUtils.lerp(root.current.rotation.z, active ? 0.025 : 0, delta * 3);
    }
    if (packet.current) {
      const progress = active ? (Math.sin(clock.elapsedTime * 2.4) + 1) / 2 : 0.5;
      packet.current.position.x = THREE.MathUtils.lerp(-0.2, 0.55, progress);
      packet.current.position.y = THREE.MathUtils.lerp(0.75, 0.75, progress);
    }
  });
  return (
    <group ref={root} position={[2.25, -0.6, 1.75]} rotation={[0.02, -0.25, 0]}>
      <RoundedBox args={[1.05, 1.9, 0.16]} radius={0.16} position={[-0.72, 0.65, 0.18]}>
        <meshStandardMaterial color={steel} metalness={0.84} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.82, 1.58, 0.03]} radius={0.11} position={[-0.72, 0.65, 0.285]}>
        <meshStandardMaterial color="#070b0f" emissive={active ? acid : violet} emissiveIntensity={active ? 0.42 : 0.06} />
      </RoundedBox>
      <RoundedBox args={[2.2, 1.35, 0.14]} radius={0.12} position={[0.75, 0.65, -0.1]}>
        <meshStandardMaterial color={steel} metalness={0.84} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[1.95, 1.08, 0.03]} radius={0.07} position={[0.75, 0.68, 0]}>
        <meshStandardMaterial color="#070b0f" emissive={active ? acid : "#111"} emissiveIntensity={active ? 0.34 : 0.04} />
      </RoundedBox>
      <Line points={[[-0.2, 0.75, 0.45], [0.55, 0.75, 0.26]]} color={acid} lineWidth={active ? 2 : 0.7} dashed dashScale={3} />
      <mesh ref={packet} position={[0.1, 0.75, 0.38]}>
        <octahedronGeometry args={[0.07, 0]} />
        <meshBasicMaterial color={active ? "#ffffff" : acid} />
      </mesh>
      <mesh position={[0.55, -0.18, -0.05]}>
        <boxGeometry args={[2.35, 0.13, 0.82]} />
        <meshStandardMaterial color={darkSteel} metalness={0.9} roughness={0.28} />
      </mesh>
      {[-0.25, 0.5, 1.25].map((x) => (
        <mesh key={x} position={[x, -0.05, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.11, 0.025, 8, 16]} />
          <meshStandardMaterial color={copper} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function MachineWorld({ selectedProject }: { selectedProject: number }) {
  const world = useRef<Group>(null);
  const targetRotation = [-0.05, 0.22, 0.08, -0.24, -0.38, -0.44][selectedProject] ?? 0;
  const routes = useMemo(
    () => [
      [[-2.7, -0.72, 0.2], [0.4, -0.72, 0.2], [0.5, 0.2, -0.3]],
      [[0.5, -0.72, -0.3], [2.7, -0.72, -0.9], [3.15, -0.5, -1]],
      [[0.8, -0.74, 0.45], [1.75, -0.74, 1.35], [2.25, -0.55, 1.75]],
    ] as [number, number, number][][],
    [],
  );

  useFrame(({ pointer }, delta) => {
    if (!world.current) return;
    world.current.rotation.y = THREE.MathUtils.lerp(world.current.rotation.y, targetRotation + pointer.x * 0.035, Math.min(1, delta * 2.5));
    world.current.rotation.x = THREE.MathUtils.lerp(world.current.rotation.x, -0.08 + pointer.y * 0.018, Math.min(1, delta * 2.5));
    world.current.position.y = THREE.MathUtils.lerp(world.current.position.y, selectedProject > 2 ? -0.12 : -0.18, delta * 2);
  });

  return (
    <group ref={world} position={[0.8, -0.18, 0]} rotation={[-0.08, 0, 0]}>
      <EditingEngine active={selectedProject === 0 || selectedProject === 2} />
      <AgentCore active={selectedProject === 1} />
      <MarketObservatory active={selectedProject === 3} />
      <DeviceDock active={selectedProject === 4 || selectedProject === 5} />
      {routes.map((points, index) => (
        <Line
          key={index}
          points={points}
          color={index === 1 ? violet : acid}
          transparent
          opacity={selectedProject === index + 1 || selectedProject === 0 ? 0.72 : 0.12}
          lineWidth={selectedProject === index + 1 ? 1.8 : 0.7}
        />
      ))}
      <RoundedBox args={[8.4, 0.26, 5.5]} radius={0.22} position={[0.6, -1.07, 0.2]}>
        <meshStandardMaterial color="#080b0f" metalness={0.86} roughness={0.29} />
      </RoundedBox>
      <RoundedBox args={[7.9, 0.08, 5]} radius={0.16} position={[0.6, -0.9, 0.2]}>
        <meshStandardMaterial color="#0d1215" metalness={0.65} roughness={0.42} />
      </RoundedBox>
      <gridHelper args={[13, 26, "#27302b", "#141a18"]} position={[0.5, -0.85, 0.15]} />
    </group>
  );
}

export function SystemScene({
  selectedProject = 0,
  active = true,
  playing = false,
  moveInput = { x: 0, z: 0 },
  onProximityChange,
  onActivate,
}: {
  selectedProject?: number;
  active?: boolean;
  playing?: boolean;
  moveInput?: MoveInput;
  onProximityChange?: (near: boolean) => void;
  onActivate?: () => void;
}) {
  const mobile = window.matchMedia("(max-width: 780px)").matches;

  return (
    <Canvas
      camera={{ position: mobile ? [0.8, 2.2, 10.8] : [0.8, 1.7, 9.2], fov: mobile ? 48 : 40 }}
      dpr={mobile ? [0.75, 1] : [1, 1.45]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.34} />
        <hemisphereLight args={["#dce8ff", "#15100d", 0.45]} />
        <directionalLight position={[2, 7, 6]} intensity={3.8} color="#f2f2ed" />
        <pointLight position={[-3, 1, 4]} intensity={mobile ? 12 : 19} distance={10} color={acid} />
        <pointLight position={[4, 3, 2]} intensity={mobile ? 10 : 16} distance={9} color={violet} />
        <pointLight position={[0, -0.2, 1]} intensity={mobile ? 3 : 7} distance={5} color="#d88b58" />
        <fog attach="fog" args={["#05070a", 9, 18]} />
        <MachineWorld selectedProject={selectedProject} />
        <CourierRobot
          playing={playing}
          moveInput={moveInput}
          onProximityChange={onProximityChange}
          onActivate={onActivate}
        />
      </Suspense>
    </Canvas>
  );
}
