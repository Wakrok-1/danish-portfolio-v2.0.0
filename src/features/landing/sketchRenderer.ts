import { fragmentShader, vertexShader } from "./sketchShader";

const UNIFORMS = ["res", "moon", "q", "t", "px", "light"] as const;
type Uniform = (typeof UNIFORMS)[number];

export interface SketchRenderer {
  /** Takes a picture of the scene in the current theme. Call again when size or theme changes. */
  capture: (scene: SVGElement, moon: Element) => Promise<void>;
  draw: (q: number, seconds: number) => void;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed to compile");
  }
  return shader;
}

/** The SVG as an image, with every var(--token) replaced by its real colour. */
async function photograph(scene: SVGElement, width: number, height: number) {
  const copy = scene.cloneNode(true) as SVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(width));
  copy.setAttribute("height", String(height));
  const styles = getComputedStyle(document.documentElement);
  const markup = new XMLSerializer()
    .serializeToString(copy)
    .replace(/var\((--[\w-]+)\)/g, (_, token) => styles.getPropertyValue(token).trim());

  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(markup)}`;
  await image.decode();
  return image;
}

/** Returns null when the device has no WebGL. */
export function createSketchRenderer(canvas: HTMLCanvasElement): SketchRenderer | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
  gl.linkProgram(program);
  gl.useProgram(program);

  // One triangle that covers the whole canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  const at = Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<Uniform, WebGLUniformLocation | null>;
  let ready = false;
  let latest = 0;

  return {
    async capture(scene, moon) {
      const job = ++latest;
      const box = canvas.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5); // sharp enough, and cheap on phones
      const width = Math.round(box.width * scale);
      const height = Math.round(box.height * scale);
      const image = await photograph(scene, width, height);
      if (job !== latest) return; // a newer picture is on its way

      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

      // WebGL counts y from the bottom
      const area = canvas.getBoundingClientRect();
      const disc = moon.getBoundingClientRect();
      gl.uniform2f(at.res, width, height);
      gl.uniform2f(
        at.moon,
        (disc.left + disc.width / 2 - area.left) * scale,
        (area.bottom - disc.top - disc.height / 2) * scale,
      );
      gl.uniform1f(at.px, scale);
      gl.uniform1f(at.light, document.documentElement.dataset.theme === "light" ? 1 : 0);
      ready = true;
    },
    draw(q, seconds) {
      if (!ready) return;
      gl.uniform1f(at.q, q);
      gl.uniform1f(at.t, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
