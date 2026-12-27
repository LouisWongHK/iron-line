import * as THREE from "three";

/**
 * Low-resolution WebGL2 scene renderer with nearest-neighbour presentation.
 * Materials remain lit in the scene pass; this final pass performs palette
 * stepping, restrained Bayer dithering, edge ink and emissive bloom.
 */
export function createPixelRenderer(canvas, options = {}) {
  const resolution = {
    width: options.width || 480,
    height: options.height || 270
  };

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    depth: true,
    stencil: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false
  });

  if (!renderer.capabilities.isWebGL2) {
    renderer.dispose();
    throw new Error("IRON LINE's Pixelcore renderer requires WebGL2.");
  }

  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap;
  renderer.autoClear = true;

  const target = new THREE.WebGLRenderTarget(resolution.width, resolution.height, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    stencilBuffer: false
  });
  target.texture.generateMipmaps = false;
  target.texture.colorSpace = THREE.SRGBColorSpace;

  const uniforms = {
    uScene: { value: target.texture },
    uResolution: { value: new THREE.Vector2(resolution.width, resolution.height) },
    uPaletteStrength: { value: options.paletteStrength ?? 0.58 },
    uEdgeStrength: { value: options.edgeStrength ?? 0.30 },
    uGlowStrength: { value: options.glowStrength ?? 0.16 },
    uDitherStrength: { value: options.ditherStrength ?? 0.55 }
  };

  const vertexShader = [
    "varying vec2 vUv;",
    "void main() {",
    "  vUv = uv;",
    "  gl_Position = vec4(position.xy, 0.0, 1.0);",
    "}"
  ].join("\\n");

  const fragmentShader = [
    "precision highp float;",
    "varying vec2 vUv;",
    "uniform sampler2D uScene;",
    "uniform vec2 uResolution;",
    "uniform float uPaletteStrength;",
    "uniform float uEdgeStrength;",
    "uniform float uGlowStrength;",
    "uniform float uDitherStrength;",
    "float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }",
    "float bayer4(vec2 p) {",
    "  float x = mod(p.x, 4.0);",
    "  float y = mod(p.y, 4.0);",
    "  float index = 0.0;",
    "  if (y < 1.0) index = x < 1.0 ? 0.0 : (x < 2.0 ? 8.0 : (x < 3.0 ? 2.0 : 10.0));",
    "  else if (y < 2.0) index = x < 1.0 ? 12.0 : (x < 2.0 ? 4.0 : (x < 3.0 ? 14.0 : 6.0));",
    "  else if (y < 3.0) index = x < 1.0 ? 3.0 : (x < 2.0 ? 11.0 : (x < 3.0 ? 1.0 : 9.0));",
    "  else index = x < 1.0 ? 15.0 : (x < 2.0 ? 7.0 : (x < 3.0 ? 13.0 : 5.0));",
    "  return (index + 0.5) / 16.0 - 0.5;",
    "}",
    "void main() {",
    "  vec2 px = 1.0 / uResolution;",
    "  vec3 source = texture2D(uScene, vUv).rgb;",
    "  vec3 glow = vec3(0.0);",
    "  glow += max(texture2D(uScene, vUv + vec2(px.x, 0.0)).rgb - 0.78, 0.0);",
    "  glow += max(texture2D(uScene, vUv - vec2(px.x, 0.0)).rgb - 0.78, 0.0);",
    "  glow += max(texture2D(uScene, vUv + vec2(0.0, px.y)).rgb - 0.78, 0.0);",
    "  glow += max(texture2D(uScene, vUv - vec2(0.0, px.y)).rgb - 0.78, 0.0);",
    "  source += glow * (uGlowStrength * 0.25);",
    "  float centerLum = lum(source);",
    "  float edge = 0.0;",
    "  edge = max(edge, abs(centerLum - lum(texture2D(uScene, vUv + vec2(px.x, 0.0)).rgb)));",
    "  edge = max(edge, abs(centerLum - lum(texture2D(uScene, vUv - vec2(px.x, 0.0)).rgb)));",
    "  edge = max(edge, abs(centerLum - lum(texture2D(uScene, vUv + vec2(0.0, px.y)).rgb)));",
    "  edge = max(edge, abs(centerLum - lum(texture2D(uScene, vUv - vec2(0.0, px.y)).rgb)));",
    "  float ink = smoothstep(0.13, 0.26, edge) * uEdgeStrength;",
    "  float dither = bayer4(gl_FragCoord.xy) * (0.032 * uDitherStrength);",
    "  float levels = 5.0;",
    "  float steppedLum = floor(clamp(lum(source) + dither, 0.0, 1.0) * (levels - 1.0) + 0.5) / (levels - 1.0);",
    "  vec3 stepped = source * (steppedLum / max(lum(source), 0.035));",
    "  vec3 result = mix(source, stepped, uPaletteStrength);",
    "  result *= (1.0 - ink);",
    "  gl_FragColor = vec4(clamp(result, 0.0, 1.0), 1.0);",
    "}"
  ].join("\\n");

  const postMaterial = new THREE.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader,
    fragmentShader
  });

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  postCamera.position.z = 1;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial);
  quad.frustumCulled = false;
  postScene.add(quad);

  function setResolution(width, height) {
    resolution.width = Math.max(160, Math.round(width));
    resolution.height = Math.max(90, Math.round(height));
    target.setSize(resolution.width, resolution.height);
    uniforms.uResolution.value.set(resolution.width, resolution.height);
  }

  function render(scene, camera) {
    const cssWidth = Math.max(1, canvas.clientWidth || canvas.width || 1);
    const cssHeight = Math.max(1, canvas.clientHeight || canvas.height || 1);
    renderer.setSize(cssWidth, cssHeight, false);
    renderer.setRenderTarget(target);
    renderer.clear(true, true, true);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.clear(true, true, true);
    renderer.render(postScene, postCamera);
  }

  function dispose() {
    target.dispose();
    postMaterial.dispose();
    quad.geometry.dispose();
    renderer.dispose();
  }

  return {
    renderer, target, resolution, uniforms, render, setResolution, dispose,
    get isWebGL2() { return renderer.capabilities.isWebGL2; }
  };
}
