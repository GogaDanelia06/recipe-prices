/* eslint-disable react-hooks/immutability -- three.js objects are changed in place every frame, outside React */
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { createGrains, createPieces, FOODS, type FoodId, type Pose } from "./arrangement";
import { createBowl, createRice, createRiceBase } from "./food";
import { glowTexture } from "./textures";
import { dropProgress, isBuilding, landedCount, pieceProgress } from "./timeline";

const CAMERA_Z = 16;
const FOV = 28;
const INTRO_SECONDS = 1.7;
/** Tips the bowl so we look down into it. */
const BOWL_TURN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 1.16);

export type Labels = RefObject<Partial<Record<string, HTMLElement | null>>>;

export interface SceneProps {
  track: RefObject<HTMLElement | null>;
  labels: Labels;
  still: boolean;
  /** Where the bill ends, in pixels from the top. Phones put the bowl below it. */
  floor: number;
  visible: boolean;
  onStage: (building: boolean, landed: number) => void;
}

const BOWL_WIDTH = 4.2;
/** Room for the demo label under the bowl, in pixels. */
const PHONE_FOOTER = 52;

const position = new THREE.Vector3();
const start = new THREE.Vector3();
const end = new THREE.Vector3();
const peak = new THREE.Vector3();
const rotation = new THREE.Quaternion();
const spin = new THREE.Quaternion();
const spinAxis = new THREE.Vector3(0.3, 1, 0.2).normalize();
const matrix = new THREE.Matrix4();
const scaleVector = new THREE.Vector3();
const bowlUp = new THREE.Vector3(0, 1, 0).applyQuaternion(BOWL_TURN);

function readScroll(track: HTMLElement | null) {
  if (!track) return 0;
  const box = track.getBoundingClientRect();
  return THREE.MathUtils.clamp(-box.top / Math.max(1, box.height - window.innerHeight), 0, 1);
}

function World({ track, labels, still, floor, onStage }: Omit<SceneProps, "visible">) {
  const { width, height } = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  const phone = width < 760;
  const viewHeight = 2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const viewWidth = (viewHeight * width) / height;

  const world = useMemo(() => {
    const pieces = createPieces(phone);
    // Phones draw half the grains, each a little bigger, so the bowl still looks full.
    const grainCount = phone ? 850 : 1700;
    const bowl = new THREE.Group();
    const riceBase = createRiceBase();
    bowl.add(createBowl(), riceBase);
    bowl.quaternion.copy(BOWL_TURN);
    return { pieces, bowl, riceBase, rice: createRice(grainCount, phone ? 1.3 : 1), grains: createGrains(grainCount), glow: glowTexture() };
  }, [phone]);

  const layout = useMemo(() => {
    const free = (height - PHONE_FOOTER - floor) / height;
    const size = phone ? Math.min(0.66, (viewWidth * 0.76) / BOWL_WIDTH, (viewHeight * free) / BOWL_WIDTH) : Math.min(1, (viewWidth * 0.3) / BOWL_WIDTH);
    const [x, y] = phone ? [0.5, floor / height + free / 2] : [0.735, 0.53];
    return { size, bowl: new THREE.Vector3((x - 0.5) * viewWidth, (0.5 - y) * viewHeight, 0) };
  }, [phone, height, floor, viewWidth, viewHeight]);

  // The still version draws only on demand, so a new layout has to ask for a frame.
  useEffect(() => invalidate(), [invalidate, layout]);

  const root = useRef<THREE.Group>(null);
  const scroll = useRef(still ? 1 : 0);
  const pointer = useRef({ x: 0, y: 0 });
  const stage = useRef("");

  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [still]);

  /** Writes the pose of one piece into `position` and `rotation`; returns its scale. */
  const place = (pose: Pose, t: number, time: number, intro: number, seed: number) => {
    let [fx, fy] = pose.float;
    const z = pose.float[2];
    if (phone) {
      fx = THREE.MathUtils.clamp((fx - 0.46) / 0.54, 0, 1);
      fy = 0.5 + fy * 0.5;
    }
    const depth = (CAMERA_Z - z) / CAMERA_Z;
    start.set((fx - 0.5) * viewWidth * depth, (0.5 - fy) * viewHeight * depth, z);
    // Ingredients arrive from further out, then settle.
    start.sub(layout.bowl).multiplyScalar(1 + (1 - intro) * 0.55).add(layout.bowl);
    if (!still) start.y += Math.sin(time * 0.7 + seed * 1.7) * 0.055;

    end.copy(pose.target).multiplyScalar(layout.size).applyQuaternion(BOWL_TURN).add(layout.bowl);
    peak.copy(end).addScaledVector(bowlUp, 3.4 * layout.size);
    const a = (1 - t) * (1 - t);
    const b = 2 * t * (1 - t);
    position.copy(start).multiplyScalar(a).addScaledVector(peak, b).addScaledVector(end, t * t);

    rotation.copy(pose.floatTurn);
    if (!still) rotation.premultiply(spin.setFromAxisAngle(spinAxis, Math.sin(time * 0.35 + seed) * 0.28));
    rotation.slerp(spin.copy(BOWL_TURN).multiply(pose.targetTurn), t);
    return layout.size * intro;
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    const goal = still ? 1 : readScroll(track.current);
    scroll.current = still ? 1 : THREE.MathUtils.damp(scroll.current, goal, 7, dt);
    const s = scroll.current;
    const introRaw = still ? 1 : Math.min(1, time / INTRO_SECONDS);
    const intro = 1 - (1 - introRaw) ** 4;

    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.current.x * 0.13, 4, dt);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, pointer.current.y * 0.1, 4, dt);
    }
    world.bowl.position.copy(layout.bowl);
    world.bowl.scale.setScalar(layout.size * (0.75 + intro * 0.25));

    const amounts = Object.fromEntries(FOODS.map((id, i) => [id, dropProgress(s, i)])) as Record<FoodId, number>;

    world.pieces.forEach((piece, i) => {
      const t = pieceProgress(amounts[piece.food], piece.delay);
      const size = place(piece, t, time, intro, i);
      piece.object.position.copy(position);
      piece.object.quaternion.copy(rotation);
      piece.object.scale.setScalar(size);
      if (piece.lead) moveLabel(labels.current[piece.food], t, s, intro);
    });

    world.grains.forEach((grain, i) => {
      const t = pieceProgress(amounts.rice, grain.delay);
      const size = place(grain, t, time, intro, 2);
      world.rice.setMatrixAt(i, matrix.compose(position, rotation, scaleVector.setScalar(size)));
      if (i === 0) moveLabel(labels.current.rice, t, s, intro);
    });
    world.rice.instanceMatrix.needsUpdate = true;
    const filled = THREE.MathUtils.smoothstep(amounts.rice, 0.45, 1);
    world.riceBase.visible = filled > 0;
    world.riceBase.scale.set(filled, 1, filled);
    world.riceBase.position.y = (filled - 1) * 0.7;

    const landed = landedCount(s, FOODS.length);
    const next = `${isBuilding(s)}-${landed}`;
    if (next !== stage.current) {
      stage.current = next;
      onStage(isBuilding(s), landed);
    }
  });

  function moveLabel(label: HTMLElement | null | undefined, t: number, s: number, intro: number) {
    if (!label) return;
    const x = (position.x / (viewWidth * ((CAMERA_Z - position.z) / CAMERA_Z)) + 0.5) * width;
    const y = (0.5 - position.y / (viewHeight * ((CAMERA_Z - position.z) / CAMERA_Z))) * height;
    const moving = t > 0.005 && t < 0.93;
    const resting = !phone && s < 0.05 && label.dataset.featured === "true" && intro > 0.97;
    label.style.opacity = !still && (moving || resting) ? "1" : "0";
    const half = label.offsetWidth / 2 + 10;
    const left = THREE.MathUtils.clamp(x, half, width - half);
    label.style.transform = `translate(${left}px, ${y + 34}px) translateX(-50%)`;
  }

  return (
    <>
      <directionalLight
        position={[-5, 8, 13]} intensity={2.3} color="#fff3e0" castShadow
        shadow-mapSize={[2048, 2048]} shadow-radius={7} shadow-bias={-0.0004} shadow-normalBias={0.02}
        shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-camera-far={36}
      />
      <Environment resolution={256} environmentIntensity={0.75}>
        <Lightformer form="rect" intensity={3.2} position={[-5, 5, 7]} scale={[7, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} position={[7, 2, 5]} scale={[3, 8, 1]} target={[0, 0, 0]} color="#ffe9cc" />
        <Lightformer form="circle" intensity={1.4} position={[0, -6, 6]} scale={5} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.45} position={[0, 0, 12]} scale={[20, 14, 1]} target={[0, 0, 0]} />
      </Environment>
      <mesh position={[0, 0, -2.6]} receiveShadow>
        <planeGeometry args={[40, 24]} />
        <shadowMaterial opacity={0.13} />
      </mesh>
      <group ref={root}>
        <mesh position={[layout.bowl.x + 0.35 * layout.size, layout.bowl.y - 0.6 * layout.size, -2.5]} scale={6.6 * layout.size}>
          <planeGeometry />
          <meshBasicMaterial map={world.glow} transparent depthWrite={false} toneMapped={false} />
        </mesh>
        <primitive object={world.bowl} />
        <primitive object={world.rice} />
        {world.pieces.map((piece, i) => <primitive key={i} object={piece.object} />)}
      </group>
    </>
  );
}

export default function Scene({ visible, still, ...rest }: SceneProps) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.75]}
      frameloop={still ? "demand" : visible ? "always" : "never"}
      camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      aria-hidden
    >
      <World still={still} {...rest} />
    </Canvas>
  );
}
