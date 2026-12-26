import * as THREE from "three";
import type { SkillClass } from "@/data/classes";
import { createKit, type SharedUniforms } from "../material";
import { cylinder, group, lathe, mergeStillParts, ring } from "../shapes";
import { createBuilder } from "./builder";
import { createExplorer } from "./explorer";
import type { CatBuilder } from "./types";
import { createVoice } from "./voice";
import { createWizard } from "./wizard";

const builders: Record<SkillClass["id"], CatBuilder> = {
  builder: createBuilder,
  voice: createVoice,
  wizard: createWizard,
  explorer: createExplorer,
};

/** A finished cat on its floating stand, ready to be placed on the stage. */
export function createCat(item: SkillClass, shared: SharedUniforms) {
  const kit = createKit(shared);
  const cat = builders[item.id](kit, item.accent);
  const holder = new THREE.Group();

  const stand = group(holder);
  kit.add(stand, lathe([[0, -0.42], [0.25, -0.4], [0.62, -0.27], [0.9, -0.14], [0.92, -0.08], [0, -0.079]]), "#4a3f73");
  kit.add(stand, cylinder(0.96, 0.96, 0.1, 64), "#6d5fa3", { position: [0, -0.05, 0] });
  kit.add(stand, ring(0.8, 0.022), item.accent, { position: [0, 0.005, 0], rotation: [Math.PI / 2, 0, 0], line: 0, glow: 1 });
  holder.add(cat.root);
  mergeStillParts(holder);

  // an invisible cylinder that catches the pointer
  const target = new THREE.Mesh(cylinder(1, 1, 2.7, 12), new THREE.MeshBasicMaterial({ visible: false }));
  target.position.y = 1.2;
  holder.add(target);

  return { ...cat, holder, target, uniforms: kit.uniforms, accent: new THREE.Color(item.accent) };
}
