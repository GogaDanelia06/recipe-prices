import * as THREE from "three";
import { createFood, surface } from "./food";
import { between, random } from "./random";

/** Ingredient ids, in the order they drop into the bowl. */
export const FOODS = ["rice", "chicken", "chickpeas", "cucumber", "cherry-tomato", "egg", "basil", "lemon"] as const;
export type FoodId = (typeof FOODS)[number];

export interface Pose {
  /** Place on screen as a share of width and height, plus depth toward the viewer. */
  float: [x: number, y: number, z: number];
  floatTurn: THREE.Quaternion;
  /** Place inside the bowl, in bowl coordinates. */
  target: THREE.Vector3;
  targetTurn: THREE.Quaternion;
  /** Start delay within its group, 0 to 1. */
  delay: number;
}

export interface Piece extends Pose {
  food: FoodId;
  object: THREE.Object3D;
  /** Marks the piece that carries its group's price label. */
  lead: boolean;
}

const turn = (x: number, y: number, z: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, "YXZ"));
const inBowl = (x: number, z: number, lift = 0) => new THREE.Vector3(x, surface(Math.hypot(x, z)) + lift, z);
/** Mostly facing the viewer, with some tilt so the depth reads. */
const facing = (tilt = 0.42) =>
  turn(1.25 + between(-tilt, tilt), between(-tilt, tilt), between(-tilt, tilt)).multiply(turn(0, between(-3, 3), 0));

type Spot = { float: Pose["float"]; target: THREE.Vector3; targetTurn: THREE.Quaternion; object: THREE.Object3D; tilt?: number };

export function createPieces(phone: boolean): Piece[] {
  const peas = phone ? 16 : 30;
  const food = createFood();
  const pieces: Piece[] = [];
  const add = (id: FoodId, spots: Spot[]) =>
    spots.forEach((spot, i) =>
      pieces.push({ ...spot, food: id, floatTurn: facing(spot.tilt), delay: spots.length > 1 ? i / (spots.length - 1) : 0, lead: i === 0 }));

  const chickenFloats: Pose["float"][] = [[0.545, 0.19, 0.6], [0.6, 0.1, -0.8], [0.5, 0.3, -1], [0.63, 0.23, -0.4], [0.49, 0.1, -1.6]];
  add("chicken", chickenFloats.map((float, i) => ({
    float, object: food.chicken(), target: inBowl(-1.36 + i * 0.27, 0.42 + i * 0.13, 0.2 + i * 0.015), targetTurn: turn(0, -0.32 + i * 0.05, 0.42),
  })));

  add("chickpeas", Array.from({ length: peas }, (_, i) => {
    const a = i * 2.4;
    const r = Math.sqrt(i / peas) * 0.68;
    const spread = Math.sqrt(i / peas) * 0.075;
    return {
      float: [0.93 + Math.cos(a) * spread, 0.47 + Math.sin(a) * spread * 1.7, between(-0.8, 0.9)] as Pose["float"],
      object: food.chickpea(), tilt: 1.5,
      target: inBowl(0.98 + Math.cos(a) * r, 0.86 + Math.sin(a) * r * 0.8, 0.13 + (i < 9 ? 0.17 : 0)), targetTurn: turn(between(-1, 1), between(-3, 3), between(-1, 1)),
    };
  }));

  const cucumberFloats: Pose["float"][] = [[0.885, 0.15, 0.4], [0.95, 0.24, -0.6], [0.82, 0.08, -0.9], [0.965, 0.09, 0.9], [0.75, 0.13, -1.6], [0.9, 0.29, -1.8], [0.86, 0.03, -1.2]];
  add("cucumber", cucumberFloats.map((float, i) => {
    const a = Math.PI + 0.02 + i * 0.235;
    return { float, object: food.cucumber(), target: inBowl(Math.cos(a) * 1.28, Math.sin(a) * 1.28, 0.15 + i * 0.012), targetTurn: turn(-0.2, -a, 0.38) };
  }));

  const tomatoFloats: Pose["float"][] = [[0.895, 0.77, 0.5], [0.955, 0.68, -0.4], [0.845, 0.9, -0.5], [0.77, 0.93, 0.2], [0.93, 0.92, -1], [0.98, 0.8, -0.8], [0.68, 0.93, -0.6], [0.83, 0.78, -1.2]];
  add("cherry-tomato", tomatoFloats.map((float, i) => {
    const a = -1.32 + (i % 4) * 0.34;
    const r = i < 4 ? 1.42 : 0.92;
    const whole = i % 3 === 2;
    return {
      float, object: whole ? food.tomatoWhole() : food.tomatoHalf(),
      target: inBowl(Math.cos(a) * r, Math.sin(a) * r, 0.24), targetTurn: turn(between(-0.25, 0.3), between(-3, 3), between(-0.3, 0.3)),
    };
  }));

  add("egg", [
    { float: [0.525, 0.6, 0.5], object: food.egg(), target: inBowl(-0.08, -0.05, 0.42), targetTurn: turn(0.12, 0.5, 0.1) },
    { float: [0.575, 0.76, -0.7], object: food.egg(), target: inBowl(0.72, 0.1, 0.4), targetTurn: turn(0.05, -0.35, -0.12) },
  ]);

  const basil: [Pose["float"], number, number, number][] = [
    [[0.7, 0.08, 0.6], 0.05, -0.72, 0.4], [[0.012, 0.08, 4.5], -0.35, -0.5, 2.2], [[0.975, 0.93, 4.6], 0.38, -0.55, -1.2],
    [[0.47, 0.93, -0.6], 0.3, 0.62, 2.9], [[0.965, 0.37, 1.6], 0.0, -0.5, -0.4],
  ];
  add("basil", basil.map(([float, x, z, yaw], i) => ({ float, object: food.leaf(), tilt: 0.35, target: inBowl(x, z, 0.46 + i * 0.035), targetTurn: turn(0.12, yaw, 0.1) })));

  // Corner leaves sit close to the viewer; their shadow would fall across the text.
  for (const piece of pieces) {
    if (piece.float[2] > 3) piece.object.traverse((o) => { o.castShadow = false; });
  }

  add("lemon", [
    { float: [0.64, 0.84, 0.3], object: food.lemon(), target: inBowl(1.52, -0.08, 0.42), targetTurn: turn(0.2, 0, 0.75) },
    { float: [0.585, 0.92, -0.6], object: food.lemon(), target: inBowl(1.36, 0.2, 0.4), targetTurn: turn(0.35, 0, 0.6) },
  ]);
  return pieces;
}

export function createGrains(count: number): Pose[] {
  return Array.from({ length: count }, (_, i) => {
    const r = Math.sqrt((i + 0.5) / count) * 1.83;
    const a = i * 2.39996;
    const cloud = Math.abs(random() + random() + random() - 1.5) * 0.085;
    const b = random() * Math.PI * 2;
    return {
      float: [0.545 + Math.cos(b) * cloud * 0.5, 0.45 + Math.sin(b) * cloud * 0.95, between(-1.2, 0.4)],
      floatTurn: turn(between(-3, 3), between(-3, 3), 0),
      target: inBowl(Math.cos(a) * r, Math.sin(a) * r, between(-0.02, 0.05)),
      targetTurn: turn(between(-0.4, 0.4), between(-3, 3), 0),
      delay: random(),
    };
  });
}
