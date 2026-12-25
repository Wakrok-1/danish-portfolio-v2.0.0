import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

/*
 * Every cat part uses this one cartoon material.
 * `reveal` is a height: below it the cat is painted, above it the cat is a line sketch.
 */
const noise = `
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;

const vertexShader = `
attribute vec3 tint;
attribute vec3 look; // glow, gloss, outline width
uniform vec2 res; uniform mat4 toCat;
varying vec3 vN, vV, vC, vTint, vLook;
void main() {
  vTint = tint;
  vLook = look;
  vec4 world = modelMatrix * vec4(position, 1.);
  vC = (toCat * world).xyz;
  vec4 view = viewMatrix * world;
  vV = -view.xyz;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * view;
  // outlines are the same shape, pushed outwards by a few pixels
  if (look.z > 0.) {
    vec2 d = (projectionMatrix * vec4(vN, 0.)).xy;
    gl_Position.xy += normalize(d + 1e-5) * look.z / res * gl_Position.w * 2.;
  }
}`;

const fragmentShader = `
uniform vec3 paper, pen, rim;
uniform float reveal, line, opacity;
varying vec3 vN, vV, vC, vTint, vLook;
${noise}
void main() {
  vec3 color = vTint;
  float glow = vLook.x, gloss = vLook.y;
  vec3 N = normalize(vN), E = normalize(vV), L = normalize(vec3(-.45, .75, .6));
  if (!gl_FrontFacing && line < .5) N = -N;

  // cartoon light: shade, base, highlight, shine, rim
  float l = dot(N, L) * .5 + .5;
  vec3 c = color * mix(vec3(.5, .46, .72), vec3(1.), smoothstep(.40, .50, l));
  c += color * .22 * smoothstep(.80, .86, l);
  c += gloss * smoothstep(.93, .96, dot(N, normalize(L + E)));
  float f = 1. - max(dot(N, E), 0.);
  c += rim * smoothstep(.62, .74, f) * smoothstep(-.1, .5, N.x + .35 * N.y) * .55;
  c = mix(c, color, glow);
  if (line > .5) c = color;

  // sketch above the reveal height, colour below it, azure on the edge
  float e = vC.y - reveal;
  if (abs(e) < .7) e += (n3(vC * 3.2) - .5) * .55;
  float k = 1. - smoothstep(-.03, .03, e);
  float band = exp(-abs(e) * (e > 0. ? 9. : 16.));
  c = mix(line > .5 ? pen : paper, c, k);
  c = mix(c, vec3(.36, .78, 1.), clamp(band * .95, 0., 1.));
  gl_FragColor = vec4(c, mix(1., opacity, k));
  #include <colorspace_fragment>
}`;

export type Vec3 = [number, number, number];

export interface PartOptions {
  position?: Vec3;
  rotation?: Vec3;
  scale?: number | Vec3;
  /** Outline thickness in pixels, 0 for none */
  line?: number;
  /** 0 to 1: how much the part ignores light */
  glow?: number;
  /** 0 to 1: how shiny it is */
  gloss?: number;
  opacity?: number;
  /** Draw both sides, for open shapes like a cape */
  twoSided?: boolean;
  /** Set this when your code moves or scales the part itself, so it is not merged with others */
  live?: boolean;
}

/** Colours and sizes that all cats share */
export interface SharedUniforms {
  [name: string]: THREE.IUniform;
  paper: THREE.IUniform<THREE.Color>;
  pen: THREE.IUniform<THREE.Color>;
  rim: THREE.IUniform<THREE.Color>;
  res: THREE.IUniform<THREE.Vector2>;
}

export interface Kit {
  add: (parent: THREE.Object3D, shape: THREE.BufferGeometry, color: string, options?: PartOptions) => THREE.Mesh;
  uniforms: { reveal: THREE.IUniform<number>; toCat: THREE.IUniform<THREE.Matrix4> };
}

const INK = "#0a0614";

/** Writes one colour and look into every point of a shape */
function paint(shape: THREE.BufferGeometry, color: string, look: Vec3) {
  const { r, g, b } = new THREE.Color(color);
  const count = shape.attributes.position.count;
  const tints = new Float32Array(count * 3);
  const looks = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    tints.set([r, g, b], i * 3);
    looks.set(look, i * 3);
  }
  shape.setAttribute("tint", new THREE.BufferAttribute(tints, 3));
  shape.setAttribute("look", new THREE.BufferAttribute(looks, 3));
  return shape;
}

/** A copy where triangles share their corner points, which is far less work to draw */
function compact(shape: THREE.BufferGeometry) {
  const copy = shape.clone();
  copy.deleteAttribute("uv");
  return copy.index ? copy : mergeVertices(copy);
}

/** One kit per cat, because each cat turns from sketch to colour on its own. */
export function createKit(shared: SharedUniforms): Kit {
  const uniforms: Kit["uniforms"] = { reveal: { value: -1.2 }, toCat: { value: new THREE.Matrix4() } };
  const cache = new Map<string, THREE.ShaderMaterial>();

  /** Only what cannot be stored in the shape makes a new material */
  const material = (kind: "fill" | "line", twoSided = false, opacity = 1) => {
    const key = `${kind} ${twoSided} ${opacity}`;
    const known = cache.get(key);
    if (known) return known;
    const made = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: kind === "line" ? THREE.BackSide : twoSided ? THREE.DoubleSide : THREE.FrontSide,
      transparent: opacity < 1,
      uniforms: { ...shared, ...uniforms, line: { value: kind === "line" ? 1 : 0 }, opacity: { value: opacity } },
    });
    cache.set(key, made);
    return made;
  };

  const add: Kit["add"] = (parent, shape, color, options = {}) => {
    const { position, rotation, scale, line = 2.2, glow = 0, gloss = 0, opacity, twoSided, live } = options;
    const base = compact(shape);
    const mesh = new THREE.Mesh(paint(base.clone(), color, [glow, gloss, 0]), material("fill", twoSided, opacity));
    if (position) mesh.position.set(...position);
    if (rotation) mesh.rotation.set(...rotation);
    if (scale !== undefined) typeof scale === "number" ? mesh.scale.setScalar(scale) : mesh.scale.set(...scale);
    if (line) mesh.add(new THREE.Mesh(paint(base, INK, [0, 0, line]), material("line")));
    mesh.userData.live = live;
    parent.add(mesh);
    return mesh;
  };

  return { add, uniforms };
}
