import * as THREE from "three";
import { between, random } from "./random";
import { cucumberFace, leafTexture, lemonFace, tomatoFace, woodTexture } from "./textures";

const glossy = (color: string, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.2, ...extra });

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material | THREE.Material[]) {
  const result = new THREE.Mesh(geometry, material);
  result.castShadow = result.receiveShadow = true;
  return result;
}

/** All pieces are built lying flat, with the side to show facing +Y. */
export function createFood() {
  const leafMap = leafTexture();
  const leafMaterial = new THREE.MeshPhysicalMaterial({ map: leafMap, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4, side: THREE.DoubleSide });
  const leafGeometry = createLeafGeometry();
  const stemMaterial = new THREE.MeshStandardMaterial({ color: "#79a844", roughness: 0.6 });

  const leaf = () => {
    const group = new THREE.Group();
    group.add(mesh(leafGeometry, leafMaterial));
    const stem = mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.22, 8), stemMaterial);
    stem.rotation.x = Math.PI / 2;
    stem.position.set(0, -0.075, 0.6);
    group.add(stem);
    return group;
  };

  const tomatoSkin = glossy("#d3200f", { roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 });
  const tomatoCut = new THREE.MeshPhysicalMaterial({ map: tomatoFace(), roughness: 0.5, clearcoat: 0.1, specularIntensity: 0.35 });
  const calyxMaterial = new THREE.MeshStandardMaterial({ color: "#4d8a2c", roughness: 0.6, side: THREE.DoubleSide });
  const halfDome = new THREE.SphereGeometry(0.3, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const cutDisc = new THREE.CircleGeometry(0.3, 48).rotateX(-Math.PI / 2);

  const tomatoHalf = () => {
    const group = new THREE.Group();
    group.add(mesh(halfDome, tomatoSkin), mesh(cutDisc, tomatoCut));
    return group;
  };

  const tomatoWhole = () => {
    const group = new THREE.Group();
    group.add(mesh(new THREE.SphereGeometry(0.29, 48, 32).scale(1, 0.92, 1), tomatoSkin));
    for (let i = 0; i < 5; i++) {
      const arm = new THREE.Group();
      const sepal = mesh(leafGeometry, calyxMaterial);
      sepal.scale.set(0.16, 0.5, 0.28);
      sepal.position.z = -0.13;
      sepal.rotation.x = -0.32;
      arm.add(sepal);
      arm.position.y = 0.285;
      arm.rotation.y = (i / 5) * Math.PI * 2;
      group.add(arm);
    }
    const stalk = mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.15, 8), calyxMaterial);
    stalk.position.y = 0.33;
    stalk.rotation.z = 0.25;
    group.add(stalk);
    return group;
  };

  const cucumberCut = new THREE.MeshPhysicalMaterial({ map: cucumberFace(), roughness: 0.3, clearcoat: 0.6 });
  const cucumberSkin = glossy("#2f6b22");
  const cucumberGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.09, 56);
  const cucumber = () => mesh(cucumberGeometry, [cucumberSkin, cucumberCut, cucumberCut]);

  const lemonCut = new THREE.MeshPhysicalMaterial({ map: lemonFace(), roughness: 0.25, clearcoat: 0.8 });
  const lemonGeometry = new THREE.CylinderGeometry(0.47, 0.47, 0.1, 56);
  const lemon = () => mesh(lemonGeometry, [glossy("#f0bd18"), lemonCut, lemonCut]);

  const eggWhite = glossy("#fbf7ee", { roughness: 0.3, clearcoat: 0.5 });
  const yolk = glossy("#f09a1c", { roughness: 0.5, clearcoat: 0.25 });
  const egg = () => {
    const group = new THREE.Group();
    const dome = new THREE.SphereGeometry(0.4, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(1, 0.9, 1.28);
    const face = new THREE.CircleGeometry(0.4, 56).rotateX(-Math.PI / 2).scale(1, 1, 1.28);
    const center = mesh(new THREE.SphereGeometry(0.22, 32, 16).scale(1, 0.28, 1), yolk);
    center.position.z = 0.05;
    group.add(mesh(dome, eggWhite), mesh(face, eggWhite), center);
    return group;
  };

  const chickpeaMaterial = new THREE.MeshPhysicalMaterial({ color: "#d9a85c", roughness: 0.5, clearcoat: 0.3, sheen: 0.4 });
  const chickpeaGeometry = createChickpeaGeometry();
  const chickpea = () => mesh(chickpeaGeometry, chickpeaMaterial);

  const chickenMaterial = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  const chicken = () => mesh(createChickenGeometry(), chickenMaterial);

  return { leaf, tomatoHalf, tomatoWhole, cucumber, lemon, egg, chickpea, chicken };
}

function createLeafGeometry() {
  const geometry = new THREE.PlaneGeometry(2, 1, 28, 40);
  const position = geometry.getAttribute("position");
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i);
    const v = position.getY(i) + 0.5;
    const width = 0.36 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.72)), 0.8);
    const quilting = Math.sin((v - Math.abs(u) * 0.17) * Math.PI * 2 * 8.7) * 0.012 * Math.abs(u) * (1 - Math.abs(u) ** 4);
    const y = Math.abs(u) * width * 0.38 - (v - 0.5) ** 2 * 0.32 + quilting;
    position.setXYZ(i, u * width, y, 0.5 - v);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function createChickpeaGeometry() {
  const geometry = new THREE.SphereGeometry(0.15, 28, 20);
  const position = geometry.getAttribute("position");
  const p = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    const n = p.clone().normalize();
    const beak = Math.max(0, n.z - 0.7) * 0.42;
    const crease = Math.exp(-((n.x / 0.13) ** 2)) * Math.max(0, n.y) * 0.13;
    p.multiplyScalar(1 + beak - crease + Math.sin(n.x * 9 + n.z * 7) * 0.012);
    position.setXYZ(i, p.x, p.y, p.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function createChickenGeometry() {
  const geometry = new THREE.SphereGeometry(1, 72, 48);
  const position = geometry.getAttribute("position");
  const colors = new Float32Array(position.count * 3);
  const p = new THREE.Vector3();
  const color = new THREE.Color();
  const meat = new THREE.Color("#ecd2a6");
  const seared = new THREE.Color("#c4772f");
  const char = new THREE.Color("#4a2410");
  const phase = random() * 6;
  const square = (value: number, power: number) => Math.sign(value) * Math.abs(value) ** power;
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    const top = THREE.MathUtils.smoothstep(p.y, 0.25, 0.75);
    const noise = Math.sin(p.x * 7 + phase) * Math.sin(p.z * 9 + phase * 2) * Math.cos(p.y * 5);
    const x = square(p.x, 0.62) * 0.27;
    const z = square(p.z, 0.72) * 0.62;
    const y = square(p.y, 0.55) * 0.13;
    const stripe = THREE.MathUtils.smoothstep(Math.sin(z * 17 + x * 9 + phase), 0.55, 0.85) * top;
    position.setXYZ(i, x * (1 + noise * 0.05), y * (1 + noise * 0.08) - stripe * 0.012, z * (1 + noise * 0.03));
    color.copy(meat).lerp(seared, top * (0.75 + noise * 0.25)).lerp(char, stripe * 0.82);
    color.toArray(colors, i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function createBowl() {
  const profile = [
    [0, -1.32], [0.85, -1.32], [0.98, -1.24], [1.45, -1.02], [1.86, -0.6], [2.06, -0.12], [2.1, 0.02],
    [2.07, 0.08], [1.99, 0.09], [1.93, 0.04], [1.88, -0.16], [1.68, -0.56], [1.3, -0.86], [0.7, -1.02], [0, -1.05],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const smooth = new THREE.SplineCurve(profile).getPoints(90).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  const map = woodTexture();
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 1);
  const material = new THREE.MeshPhysicalMaterial({ map, bumpMap: map, bumpScale: 0.6, roughness: 0.48, clearcoat: 0.35, clearcoatRoughness: 0.35, side: THREE.DoubleSide });
  return mesh(new THREE.LatheGeometry(smooth, 128), material);
}

export function createRice(count: number, scale: number) {
  const geometry = new THREE.CapsuleGeometry(0.03, 0.11, 4, 8).rotateX(Math.PI / 2).scale(scale, scale, scale);
  const material = new THREE.MeshPhysicalMaterial({ color: "#fbf3df", roughness: 0.45, clearcoat: 0.25 });
  const rice = new THREE.InstancedMesh(geometry, material, count);
  rice.castShadow = rice.receiveShadow = true;
  rice.frustumCulled = false;
  const tint = new THREE.Color();
  for (let i = 0; i < count; i++) rice.setColorAt(i, tint.setHSL(0.11, 0.35, between(0.84, 0.97)));
  return rice;
}

/** Height of the food surface inside the bowl at a distance from its middle. */
export const surface = (r: number) => 0.12 - 0.12 * r * r;

export function createRiceBase() {
  const points = Array.from({ length: 24 }, (_, i) => {
    const r = (i / 23) * 1.84;
    return new THREE.Vector2(r, surface(r) - 0.04);
  });
  const base = mesh(new THREE.LatheGeometry(points, 64), new THREE.MeshStandardMaterial({ color: "#e9dcbd", roughness: 0.8, side: THREE.DoubleSide }));
  base.castShadow = false;
  return base;
}
