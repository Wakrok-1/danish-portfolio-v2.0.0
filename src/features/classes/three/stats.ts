import type * as THREE from "three";

/** Speed readout for testing. Only shows when the address has ?fps, for example /?fps#whatido */
export function createStats(renderer: THREE.WebGLRenderer) {
  if (!new URLSearchParams(window.location.search).has("fps")) return null;

  const gl = renderer.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "unknown graphics card";
  const box = document.createElement("pre");
  box.style.cssText =
    "position:fixed;left:12px;top:76px;z-index:90;margin:0;padding:8px 12px;border-radius:8px;background:#000c;color:#7dffb0;font:12px/1.5 monospace;pointer-events:none;white-space:pre-wrap;max-width:min(420px,90vw)";
  document.body.append(box);

  let frames = 0;
  let since = performance.now();
  let last = since;
  let slowest = 0;
  return {
    frame() {
      frames++;
      const now = performance.now();
      slowest = Math.max(slowest, now - last);
      last = now;
      if (now - since < 1000) return;
      const fps = Math.round((frames * 1000) / (now - since));
      const { calls, triangles } = renderer.info.render;
      box.textContent = `${fps} fps · slowest frame ${Math.round(slowest)} ms · resolution x${renderer.getPixelRatio().toFixed(2)}\n${calls} draws · ${Math.round(triangles / 1000)}k triangles\n${gpu}`;
      frames = 0;
      slowest = 0;
      since = now;
    },
    remove: () => box.remove(),
  };
}
