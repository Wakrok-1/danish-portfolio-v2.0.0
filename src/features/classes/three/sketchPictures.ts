import * as THREE from "three";

interface Box { x: number; y: number; width: number; height: number }

/**
 * The waiting cats as pictures. Drawing a whole cat for a tiny sketch is wasteful,
 * so each one is drawn into a picture once in a while and the picture is shown instead.
 */
export function createSketchPictures(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, count: number) {
  const flat = new THREE.Scene();
  const flatCamera = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1); // counts in pixels
  const plane = new THREE.PlaneGeometry(1, 1);

  const pictures = Array.from({ length: count }, () => {
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    const material = new THREE.ShaderMaterial({
      uniforms: { picture: { value: target.texture } },
      vertexShader: "varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `uniform sampler2D picture; varying vec2 at;
        void main() {
          vec4 c = texture2D(picture, at);
          gl_FragColor = vec4(c.a > 0. ? c.rgb / c.a : vec3(0.), c.a);
          #include <colorspace_fragment>
          gl_FragColor.rgb *= c.a;
        }`,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
    });
    const mesh = new THREE.Mesh(plane, material);
    mesh.visible = false;
    flat.add(mesh);
    return { target, mesh, box: { x: 0, y: 0, width: 1, height: 1 } as Box, ready: false };
  });

  const screen = new THREE.Vector2();
  const point = new THREE.Vector3();
  let shiftX = 0;
  let shiftY = 0;

  /** The part of the screen a cat needs, in pixels */
  const boxAround = (x: number, y: number, z: number, size: number): Box => {
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    for (const dx of [-1.85, 1.85]) {
      for (const dy of [-0.5, 3.2]) {
        point.set(x + dx * size, y + dy * size, z).project(camera);
        const px = ((point.x + 1) / 2) * screen.x;
        const py = ((1 - point.y) / 2) * screen.y;
        left = Math.min(left, px);
        right = Math.max(right, px);
        top = Math.min(top, py);
        bottom = Math.max(bottom, py);
      }
    }
    const x0 = Math.floor(left) - 6, y0 = Math.floor(top) - 6;
    return { x: x0, y: y0, width: Math.ceil(right) + 6 - x0, height: Math.ceil(bottom) + 6 - y0 };
  };

  return {
    resize(width: number, height: number, offsetX: number, offsetY: number) {
      screen.set(width, height);
      shiftX = offsetX;
      shiftY = offsetY;
      flatCamera.right = width;
      flatCamera.top = height;
      flatCamera.updateProjectionMatrix();
      pictures.forEach((p) => (p.ready = false));
    },
    /** Draws `scene` (with only this cat visible) into its picture, exactly as it looks on the page */
    capture(i: number, scene: THREE.Scene, at: { x: number; y: number; z: number; size: number }, res: THREE.Vector2) {
      const picture = pictures[i];
      const box = boxAround(at.x, at.y, at.z, at.size);
      const ratio = renderer.getPixelRatio();
      const width = Math.max(1, Math.round(box.width * ratio)), height = Math.max(1, Math.round(box.height * ratio));
      if (picture.target.width !== width || picture.target.height !== height) picture.target.setSize(width, height);

      camera.setViewOffset(screen.x, screen.y, shiftX + box.x, shiftY + box.y, box.width, box.height);
      res.set(box.width, box.height); // keeps the outlines equally thick
      renderer.setRenderTarget(picture.target);
      renderer.clear();
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      res.copy(screen);
      camera.setViewOffset(screen.x, screen.y, shiftX, shiftY, screen.x, screen.y);
      picture.box = box;
      picture.ready = true;
    },
    ready: (i: number) => pictures[i].ready,
    /** rise: how many pixels the cat floats up right now */
    show(i: number, visible: boolean, rise = 0) {
      const { mesh, box } = pictures[i];
      mesh.visible = visible;
      if (!visible) return;
      mesh.scale.set(box.width, box.height, 1);
      mesh.position.set(box.x + box.width / 2, screen.y - box.y - box.height / 2 + rise, 0);
    },
    refreshAll: () => pictures.forEach((p) => (p.ready = false)),
    draw: () => renderer.render(flat, flatCamera),
    dispose() {
      plane.dispose();
      pictures.forEach(({ target, mesh }) => {
        target.dispose();
        mesh.material.dispose();
      });
    },
  };
}
