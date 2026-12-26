import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Kit, PartOptions, Vec3 } from "./material";

export const ball = (radius = 1, detail = 22) =>
  new THREE.SphereGeometry(radius, detail, Math.round(detail * 0.75));

export const cylinder = (top: number, bottom: number, height: number, sides = 32) =>
  new THREE.CylinderGeometry(top, bottom, height, sides);

export const ring = (radius: number, thickness: number, arc = Math.PI * 2) =>
  new THREE.TorusGeometry(radius, thickness, 10, 40, arc);

/** Spins a profile of [radius, height] points around, like clay on a wheel */
export function lathe(profile: [number, number][], sides = 36, steps = 24) {
  const points = new THREE.SplineCurve(profile.map((p) => new THREE.Vector2(...p))).getPoints(steps);
  points.forEach((p) => (p.x = Math.max(0, p.x)));
  if (THREE.ShapeUtils.area(points) < 0) points.reverse(); // keep the outside facing out
  return new THREE.LatheGeometry(points, sides);
}

/** A tube along points. `thickness` can change from start (0) to end (1). */
export function tube(points: Vec3[], thickness: number | ((along: number) => number), steps = 30) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  if (typeof thickness === "number") return new THREE.TubeGeometry(curve, steps, thickness, 10);
  const sides = 14;
  const geometry = new THREE.TubeGeometry(curve, steps, 1, sides);
  const position = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    const along = Math.floor(i / (sides + 1)) / steps;
    const center = curve.getPointAt(along);
    v.fromBufferAttribute(position, i).sub(center).multiplyScalar(thickness(along)).add(center);
    position.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** A box with rounded corners */
export function slab(width: number, height: number, depth: number, radius = 0.08, bevel = 0.025) {
  const x = width / 2 - bevel;
  const y = height / 2 - bevel;
  const r = Math.min(radius, x, y);
  const shape = new THREE.Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.quadraticCurveTo(x, -y, x, -y + r);
  shape.lineTo(x, y - r);
  shape.quadraticCurveTo(x, y, x - r, y);
  shape.lineTo(-x + r, y);
  shape.quadraticCurveTo(-x, y, -x, y - r);
  shape.lineTo(-x, -y + r);
  shape.quadraticCurveTo(-x, -y, -x + r, -y);
  const inner = Math.max(0.001, depth - 2 * bevel);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: inner, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 5,
  });
  return geometry.translate(0, 0, -inner / 2);
}

/** A flat star with five points */
export function starShape(size: number) {
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? size * 0.44 : size;
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    if (i) star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return new THREE.ExtrudeGeometry(star, { depth: size * 0.16, bevelSize: size * 0.07, bevelThickness: size * 0.07, bevelSegments: 1 });
}

const UP = new THREE.Vector3(0, 1, 0);

/** A rounded stick from one point to another */
export function stick(kit: Kit, parent: THREE.Object3D, from: Vec3, to: Vec3, radius: number, color: string, options?: PartOptions) {
  const start = new THREE.Vector3(...from);
  const way = new THREE.Vector3(...to).sub(start);
  const mesh = kit.add(parent, new THREE.CapsuleGeometry(radius, way.length(), 4, radius < 0.02 ? 6 : 14), color, options);
  mesh.position.copy(start).addScaledVector(way, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, way.normalize());
  return mesh;
}

/** A tuft of fur: a soft, slightly bent cone that starts at `at` and points along `way` */
export function tuft(kit: Kit, parent: THREE.Object3D, at: Vec3, way: Vec3, length: number, radius: number, color: string, options?: PartOptions) {
  const shape = lathe([[0, -0.12 * length], [radius, 0], [radius * 0.72, length * 0.45], [0, length]], 10, 8);
  const mesh = kit.add(parent, shape, color, { position: at, ...options });
  mesh.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...way).normalize());
  return mesh;
}

export const group = (parent: THREE.Object3D, position: Vec3 = [0, 0, 0], rotation: Vec3 = [0, 0, 0]) => {
  const made = new THREE.Group();
  made.position.set(...position);
  made.rotation.set(...rotation);
  parent.add(made);
  return made;
};

/**
 * Joins the still parts inside each group into a few big meshes, so the
 * graphics card gets far fewer draw calls. Parts marked `live` are left alone.
 */
export function mergeStillParts(root: THREE.Object3D) {
  const groups: THREE.Object3D[] = [];
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) groups.push(o);
  });
  for (const parent of groups) {
    const byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>();
    const collect = (mesh: THREE.Mesh, matrix: THREE.Matrix4) => {
      const moved = mesh.geometry.clone().applyMatrix4(matrix);
      const material = mesh.material as THREE.Material;
      byMaterial.set(material, [...(byMaterial.get(material) ?? []), moved]);
    };
    for (const child of [...parent.children]) {
      if (!(child instanceof THREE.Mesh) || child.userData.live || !(child.material instanceof THREE.ShaderMaterial)) continue;
      child.updateMatrix();
      collect(child, child.matrix);
      child.children.forEach((outline) => collect(outline as THREE.Mesh, child.matrix));
      parent.remove(child);
    }
    byMaterial.forEach((shapes, material) => {
      const joined = mergeGeometries(shapes);
      if (joined) parent.add(new THREE.Mesh(joined, material));
    });
  }
}
