/**
 * Self-contained WebGL2 Liquid Glass effect (zero dependencies).
 * Renders real SDF-based convex glass refraction, chromatic dispersion, directional
 * rim specular highlights, soft drop shadows, and automatic CSS frosted fallback.
 */

export const MAX_GLASS_SHAPES = 12;

export const LIQUID_GLASS_DEFAULTS = Object.freeze({
  rimWidth: 38,
  bend: 1.4,
  dispersion: 0.22,
  zoom: 1.06,
  highlight: 0.9,
  colors: ["#0e0f14", "#1b1d26", "#7a3419", "#ff6a2b"],
  image: null,
  transparentOutside: false,
});

const STYLE_ID = "liquid-glass-runtime-style";

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

#define MAX_SHAPES ${MAX_GLASS_SHAPES}

out vec4 outColor;

uniform vec2 u_res;
uniform float u_dpr;
uniform vec2 u_areaSize;
uniform float u_time;
uniform vec2 u_light;
uniform int u_count;
uniform vec4 u_rects[MAX_SHAPES];
uniform vec4 u_radii[MAX_SHAPES];

uniform float u_rimWidth;
uniform float u_bend;
uniform float u_dispersion;
uniform float u_zoom;
uniform float u_highlight;
uniform int u_transparentOutside;

uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;

uniform int u_hasImage;
uniform sampler2D u_image;
uniform vec2 u_imageRes;

float sdRoundBox(vec2 p, vec2 b, vec4 rad) {
  vec2 sideR = (p.x > 0.0) ? vec2(rad.y, rad.z) : vec2(rad.x, rad.w);
  float r = (p.y > 0.0) ? sideR.y : sideR.x;
  vec2 d = abs(p) - b + r;
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 sampleGlow(vec2 px) {
  vec2 uv = clamp(px / max(u_areaSize, vec2(1.0)), 0.0, 1.0);
  float aspect = u_areaSize.x / max(u_areaSize.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(clamp(aspect, 1.0, 2.2), 1.0);
  float t = u_time * 0.22;

  // Wide smooth organic glow lobes so lens refraction flows cleanly without abrupt stripes
  vec2 warp = vec2(
    valueNoise(p * 1.15 + vec2(t * 0.35, -t * 0.24)),
    valueNoise(p * 1.2 + vec2(-t * 0.28, t * 0.32) + 4.3)
  );
  vec2 q = p + (warp - 0.5) * 0.55;

  vec2 cA = vec2(-0.55 + 0.16 * sin(t), -0.18 + 0.12 * cos(t * 0.8));
  vec2 cB = vec2(0.55 - 0.18 * cos(t * 0.85), 0.18 + 0.12 * sin(t * 1.05));
  vec2 cC = vec2(0.1 * sin(t * 0.6), -0.35 * cos(t * 0.7));

  float lobeA = exp(-dot(q - cA, q - cA) * 0.65);
  float lobeB = exp(-dot(q - cB, q - cB) * 0.75);
  float lobeC = exp(-dot(q - cC, q - cC) * 0.85);

  vec3 col = mix(u_c0, u_c1, clamp(0.28 + 0.52 * lobeA, 0.0, 1.0));
  col = mix(col, u_c2, clamp(lobeB * 0.42, 0.0, 0.48));
  col = mix(col, u_c3, clamp(lobeC * 0.28, 0.0, 0.32));
  return col;
}

vec3 sampleField(vec2 px) {
  if (u_hasImage == 1) {
    vec2 area = max(u_areaSize, vec2(1.0));
    vec2 img = max(u_imageRes, vec2(1.0));
    float areaAspect = area.x / area.y;
    float imgAspect = img.x / img.y;
    vec2 uv = px / area;
    if (imgAspect > areaAspect) {
      float scale = areaAspect / imgAspect;
      uv.x = (uv.x - 0.5) * scale + 0.5;
    } else {
      float scale = imgAspect / areaAspect;
      uv.y = (uv.y - 0.5) * scale + 0.5;
    }
    return texture(u_image, clamp(uv, 0.0, 1.0)).rgb;
  }
  return sampleGlow(px);
}

void main() {
  vec2 cssPx = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / max(u_dpr, 0.5);

  if (u_count <= 0) {
    if (u_transparentOutside == 1) {
      outColor = vec4(0.0);
    } else {
      outColor = vec4(sampleField(cssPx), 1.0);
    }
    return;
  }

  float bestDist = 1e6;
  vec4 bestRect = vec4(0.0);
  vec4 bestRad = vec4(0.0);
  float shadowAcc = 0.0;

  for (int i = 0; i < MAX_SHAPES; i++) {
    if (i >= u_count) break;
    vec4 rc = u_rects[i];
    vec4 rd = u_radii[i];
    float d = sdRoundBox(cssPx - rc.xy, rc.zw, rd);
    if (d < bestDist) {
      bestDist = d;
      bestRect = rc;
      bestRad = rd;
    }

    // Soft drop shadow anchored just beneath each shape
    float ds = sdRoundBox(cssPx - (rc.xy + vec2(0.0, 8.0)), max(rc.zw - vec2(1.5, 0.0), vec2(1.0)), rd);
    float s = exp(-max(ds, 0.0) * 0.085) * smoothstep(26.0, -4.0, ds);
    shadowAcc = max(shadowAcc, s * 0.44);
  }

  float glassAlpha = 1.0 - smoothstep(-0.5, 0.5, bestDist);
  vec3 glassCol = vec3(0.0);

  if (glassAlpha > 0.001) {
    float distInside = max(0.0, -bestDist);
    float rimW = max(u_rimWidth, 1.0);
    float t = clamp(distInside / rimW, 0.0, 1.0);
    float omt = 1.0 - t;
    float m = 1.0 - sqrt(max(0.0, 1.0 - omt * omt));

    vec2 localPos = cssPx - bestRect.xy;
    float minHalf = min(bestRect.z, bestRect.w);
    float roundBoost = min(rimW * 0.28, 14.0);
    vec4 roundRad = min(bestRad + roundBoost, vec4(minHalf));

    float eps = 2.0;
    float dx = sdRoundBox(localPos + vec2(eps, 0.0), bestRect.zw, roundRad)
             - sdRoundBox(localPos - vec2(eps, 0.0), bestRect.zw, roundRad);
    float dy = sdRoundBox(localPos + vec2(0.0, eps), bestRect.zw, roundRad)
             - sdRoundBox(localPos - vec2(0.0, eps), bestRect.zw, roundRad);
    vec2 grad = vec2(dx, dy);
    vec2 n = (length(grad) > 1e-5) ? normalize(grad) : vec2(0.0, -1.0);

    vec2 baseSample = bestRect.xy + localPos / max(u_zoom, 0.01);
    vec2 bendOffset = -n * m * rimW * u_bend;

    float rCh = sampleField(baseSample + bendOffset * (1.0 - u_dispersion)).r;
    float gCh = sampleField(baseSample + bendOffset).g;
    float bCh = sampleField(baseSample + bendOffset * (1.0 + u_dispersion)).b;
    vec3 refracted = vec3(rCh, gCh, bCh);

    // Tame bright spots inside the glass so white text maintains clean readability
    refracted -= max(refracted - 0.58, 0.0) * 0.7;

    // Subtle internal glass tint + directional specular rim highlight
    vec2 lightVec = u_light - cssPx;
    vec2 lightDir = (length(lightVec) > 1e-4) ? normalize(lightVec) : normalize(vec2(-0.4, -0.9));
    float primaryRim = pow(max(dot(n, lightDir), 0.0), 5.0);
    float oppositeRim = pow(max(dot(-n, lightDir), 0.0), 5.0);

    float rimLine = (1.0 - smoothstep(0.6, 2.8, distInside)) + 0.16 * pow(m, 2.2);
    float innerWash = mix(0.03, 0.09, m);

    glassCol = refracted + vec3(innerWash);
    glassCol += vec3(1.0, 0.985, 0.96) * u_highlight * (primaryRim * 0.58 + oppositeRim * 0.18) * rimLine;
    // Crisp 1px Fresnel bevel stroke along shape contour
    float edgeStroke = 1.0 - smoothstep(0.0, 1.35, distInside);
    glassCol += vec3(0.28, 0.27, 0.29) * edgeStroke * 0.45;
  }

  if (u_transparentOutside == 1) {
    float outsideShadow = shadowAcc * (1.0 - glassAlpha);
    float outAlpha = clamp(glassAlpha + outsideShadow, 0.0, 1.0);
    vec3 premulRgb = glassCol * glassAlpha;
    outColor = vec4(premulRgb, outAlpha);
  } else {
    vec3 bgCol = sampleField(cssPx);
    bgCol *= (1.0 - shadowAcc * 0.62);
    vec3 combined = mix(bgCol, glassCol, glassAlpha);
    outColor = vec4(combined, 1.0);
  }
}
`;

function ensureStyles() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    [data-liquid-glass="webgl2"] [data-glass] {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
      -webkit-backdrop-filter: none !important;
      backdrop-filter: none !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    [data-liquid-glass="fallback"] [data-glass] {
      background: rgba(255, 255, 255, 0.08) !important;
      -webkit-backdrop-filter: blur(18px) saturate(1.6) !important;
      backdrop-filter: blur(18px) saturate(1.6) !important;
      box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.24), 0 12px 32px -12px rgba(0, 0, 0, 0.55) !important;
    }
  `;
  document.head.appendChild(style);
}

/** @param {string} hex */
function hexToVec3(hex) {
  let clean = String(hex || "#0a0a0b").trim().replace(/^#/, "");
  if (clean.length === 3) clean = clean.split("").map((c) => c + c).join("");
  const num = Number.parseInt(clean.slice(0, 6), 16);
  if (!Number.isFinite(num)) return [0.04, 0.04, 0.045];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

/**
 * Resolve CSS computed border-radius token to px, including percentages relative to dimension.
 * @param {string} token
 * @param {number} size
 * @param {number} fallback
 */
function parseRadiusValue(token, size, fallback) {
  if (!token) return fallback;
  const t = token.trim();
  if (t.endsWith("%")) return (Number.parseFloat(t) / 100) * size;
  const px = Number.parseFloat(t);
  return Number.isFinite(px) ? px : fallback;
}

/**
 * Extract [topLeft, topRight, bottomRight, bottomLeft] clamped per CSS Borders spec.
 * @param {HTMLElement} el
 * @param {number} width
 * @param {number} height
 */
function resolveElementRadii(el, width, height) {
  const cs = getComputedStyle(el);
  const corners = [
    cs.borderTopLeftRadius,
    cs.borderTopRightRadius,
    cs.borderBottomRightRadius,
    cs.borderBottomLeftRadius,
  ].map((prop) => {
    const parts = (prop || "0px").trim().split(/\s+/);
    const rx = parseRadiusValue(parts[0], width, 0);
    const ry = parseRadiusValue(parts[1] ?? parts[0], height, rx);
    return Math.min(rx, ry);
  });

  const maxHTop = corners[0] + corners[1];
  const maxHBot = corners[3] + corners[2];
  const maxVLeft = corners[0] + corners[3];
  const maxVRight = corners[1] + corners[2];
  const scale = Math.min(
    1,
    maxHTop > 0 ? width / maxHTop : 1,
    maxHBot > 0 ? width / maxHBot : 1,
    maxVLeft > 0 ? height / maxVLeft : 1,
    maxVRight > 0 ? height / maxVRight : 1
  );
  return [
    corners[0] * scale,
    corners[1] * scale,
    corners[2] * scale,
    corners[3] * scale,
  ];
}

/**
 * @param {WebGL2RenderingContext} gl
 * @param {number} type
 * @param {string} source
 */
function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * @param {WebGL2RenderingContext} gl
 * @param {string} vsSource
 * @param {string} fsSource
 */
function createProgram(gl, vsSource, fsSource) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

/**
 * @typedef {Object} LiquidGlassOptions
 * @property {number} [rimWidth]
 * @property {number} [bend]
 * @property {number} [dispersion]
 * @property {number} [zoom]
 * @property {number} [highlight]
 * @property {string[]} [colors]
 * @property {string | HTMLImageElement | null} [image]
 * @property {boolean} [transparentOutside]
 */

/**
 * @typedef {Object} LiquidGlassController
 * @property {(next: Partial<LiquidGlassOptions>) => void} set
 * @property {() => void} refresh
 * @property {() => void} destroy
 */

/**
 * Attach WebGL2 Liquid Glass refraction to `area`, turning child `[data-glass]` elements into optical lenses.
 * @param {HTMLElement} area
 * @param {LiquidGlassOptions} [options]
 * @returns {LiquidGlassController}
 */
export function createLiquidGlass(area, options = {}) {
  if (!area || typeof window === "undefined") {
    return { set() {}, refresh() {}, destroy() {} };
  }

  ensureStyles();

  /** @type {LiquidGlassOptions} */
  const opts = {
    ...LIQUID_GLASS_DEFAULTS,
    ...options,
    colors: Array.isArray(options.colors) ? options.colors : LIQUID_GLASS_DEFAULTS.colors,
  };

  const prevInlinePosition = area.style.position;
  const prevInlineIsolation = area.style.isolation;
  const computedPos = getComputedStyle(area).position;
  let modifiedPosition = false;
  if (computedPos === "static") {
    area.style.position = "relative";
    modifiedPosition = true;
  }
  area.style.isolation = "isolate";

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "-1",
    pointerEvents: "none",
    display: "block",
  });

  const gl = /** @type {WebGL2RenderingContext | null} */ (
    canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: "low-power",
    })
  );

  const activateFallback = () => {
    area.setAttribute("data-liquid-glass", "fallback");
    if (canvas.parentNode) canvas.remove();
  };

  if (!gl) {
    activateFallback();
    return {
      set(next) {
        Object.assign(opts, next);
      },
      refresh() {},
      destroy() {
        area.removeAttribute("data-liquid-glass");
        if (modifiedPosition) area.style.position = prevInlinePosition;
        area.style.isolation = prevInlineIsolation;
      },
    };
  }

  const program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
  const buffer = gl.createBuffer();
  if (!program || !buffer) {
    if (program) gl.deleteProgram(program);
    if (buffer) gl.deleteBuffer(buffer);
    activateFallback();
    return {
      set(next) {
        Object.assign(opts, next);
      },
      refresh() {},
      destroy() {
        area.removeAttribute("data-liquid-glass");
        if (modifiedPosition) area.style.position = prevInlinePosition;
        area.style.isolation = prevInlineIsolation;
      },
    };
  }

  area.setAttribute("data-liquid-glass", "webgl2");
  area.prepend(canvas);

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const posAttr = gl.getAttribLocation(program, "a_position");
  gl.useProgram(program);
  gl.enableVertexAttribArray(posAttr);
  gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

  const loc = {
    res: gl.getUniformLocation(program, "u_res"),
    dpr: gl.getUniformLocation(program, "u_dpr"),
    areaSize: gl.getUniformLocation(program, "u_areaSize"),
    time: gl.getUniformLocation(program, "u_time"),
    light: gl.getUniformLocation(program, "u_light"),
    count: gl.getUniformLocation(program, "u_count"),
    rects: gl.getUniformLocation(program, "u_rects"),
    radii: gl.getUniformLocation(program, "u_radii"),
    rimWidth: gl.getUniformLocation(program, "u_rimWidth"),
    bend: gl.getUniformLocation(program, "u_bend"),
    dispersion: gl.getUniformLocation(program, "u_dispersion"),
    zoom: gl.getUniformLocation(program, "u_zoom"),
    highlight: gl.getUniformLocation(program, "u_highlight"),
    transparentOutside: gl.getUniformLocation(program, "u_transparentOutside"),
    c0: gl.getUniformLocation(program, "u_c0"),
    c1: gl.getUniformLocation(program, "u_c1"),
    c2: gl.getUniformLocation(program, "u_c2"),
    c3: gl.getUniformLocation(program, "u_c3"),
    hasImage: gl.getUniformLocation(program, "u_hasImage"),
    image: gl.getUniformLocation(program, "u_image"),
    imageRes: gl.getUniformLocation(program, "u_imageRes"),
  };

  let texture = /** @type {WebGLTexture | null} */ (null);
  let hasImage = false;
  let imageWidth = 1;
  let imageHeight = 1;
  let activeImageRequest = 0;

  const loadImage = (src) => {
    const token = ++activeImageRequest;
    if (!src) {
      hasImage = false;
      dirty = true;
      return;
    }
    const upload = (imgEl) => {
      if (disposed || token !== activeImageRequest) return;
      if (!texture) texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgEl);
      imageWidth = imgEl.naturalWidth || imgEl.width || 1;
      imageHeight = imgEl.naturalHeight || imgEl.height || 1;
      hasImage = true;
      dirty = true;
      scheduleLoop();
    };
    if (typeof src !== "string") {
      if (src.complete && src.naturalWidth > 0) upload(src);
      else src.addEventListener("load", () => upload(src), { once: true });
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => upload(img);
    img.onerror = () => {
      if (token === activeImageRequest) {
        hasImage = false;
        dirty = true;
      }
    };
    img.src = src;
  };

  /** @type {HTMLElement[]} */
  let glassElements = [];
  const rectsBuffer = new Float32Array(MAX_GLASS_SHAPES * 4);
  const radiiBuffer = new Float32Array(MAX_GLASS_SHAPES * 4);

  const scanGlassElements = () => {
    glassElements = /** @type {HTMLElement[]} */ ([...area.querySelectorAll("[data-glass]")]);
  };

  let disposed = false;
  let contextLost = false;
  let onScreen = true;
  let tabVisible = document.visibilityState === "visible";
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMotionQuery.matches;
  let dirty = true;
  let rafId = 0;
  let lastNow = 0;
  let elapsed = 0;
  let areaW = 1;
  let areaH = 1;
  let effectiveDpr = 1;
  let prevShapeSig = "";

  const targetLight = { x: 160, y: 0 };
  const currentLight = { x: 160, y: 0 };
  let lightInitialized = false;

  const updateCanvasSize = () => {
    const r = area.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    areaW = r.width;
    areaH = r.height;
    effectiveDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(areaW * effectiveDpr));
    const h = Math.max(1, Math.round(areaH * effectiveDpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      dirty = true;
    }
    if (!lightInitialized) {
      targetLight.x = areaW * 0.35;
      targetLight.y = 0;
      currentLight.x = targetLight.x;
      currentLight.y = targetLight.y;
      lightInitialized = true;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    return true;
  };

  const renderFrame = (dt) => {
    if (disposed || contextLost) return;
    if (!updateCanvasSize()) return;

    const areaRect = area.getBoundingClientRect();
    let count = 0;
    let sig = "";

    for (let i = 0; i < glassElements.length && count < MAX_GLASS_SHAPES; i++) {
      const el = glassElements[i];
      if (!el.isConnected) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const cx = r.left - areaRect.left + r.width * 0.5;
      const cy = r.top - areaRect.top + r.height * 0.5;
      const hx = r.width * 0.5;
      const hy = r.height * 0.5;
      const [tl, tr, br, bl] = resolveElementRadii(el, r.width, r.height);

      const off = count * 4;
      rectsBuffer[off] = cx;
      rectsBuffer[off + 1] = cy;
      rectsBuffer[off + 2] = hx;
      rectsBuffer[off + 3] = hy;
      radiiBuffer[off] = tl;
      radiiBuffer[off + 1] = tr;
      radiiBuffer[off + 2] = br;
      radiiBuffer[off + 3] = bl;
      sig += `${cx.toFixed(1)},${cy.toFixed(1)},${hx.toFixed(1)},${hy.toFixed(1)},${tl.toFixed(1)};`;
      count++;
    }

    if (sig !== prevShapeSig) {
      prevShapeSig = sig;
      dirty = true;
    }

    const ease = 1 - Math.exp(-Math.min(dt, 0.05) * 8.0);
    const dx = (targetLight.x - currentLight.x) * ease;
    const dy = (targetLight.y - currentLight.y) * ease;
    const pointerSettled = Math.abs(targetLight.x - currentLight.x) < 0.05 && Math.abs(targetLight.y - currentLight.y) < 0.05;
    if (!pointerSettled) {
      currentLight.x += dx;
      currentLight.y += dy;
      dirty = true;
    } else if (currentLight.x !== targetLight.x || currentLight.y !== targetLight.y) {
      currentLight.x = targetLight.x;
      currentLight.y = targetLight.y;
      dirty = true;
    }

    const staticMode = reducedMotion || hasImage;
    if (staticMode && !dirty) return;
    if (!reducedMotion) elapsed += Math.min(dt, 0.05);

    const palette = Array.isArray(opts.colors) && opts.colors.length ? opts.colors : LIQUID_GLASS_DEFAULTS.colors;
    const c0 = hexToVec3(palette[0]);
    const c1 = hexToVec3(palette[1] || palette[0]);
    const c2 = hexToVec3(palette[2] || palette[1] || palette[0]);
    const c3 = hexToVec3(palette[3] || palette[2] || palette[0]);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);

    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.dpr, effectiveDpr);
    gl.uniform2f(loc.areaSize, areaW, areaH);
    gl.uniform1f(loc.time, elapsed);
    gl.uniform2f(loc.light, currentLight.x, currentLight.y);
    gl.uniform1i(loc.count, count);
    gl.uniform4fv(loc.rects, rectsBuffer);
    gl.uniform4fv(loc.radii, radiiBuffer);

    gl.uniform1f(loc.rimWidth, Number(opts.rimWidth ?? LIQUID_GLASS_DEFAULTS.rimWidth));
    gl.uniform1f(loc.bend, Number(opts.bend ?? LIQUID_GLASS_DEFAULTS.bend));
    gl.uniform1f(loc.dispersion, Number(opts.dispersion ?? LIQUID_GLASS_DEFAULTS.dispersion));
    gl.uniform1f(loc.zoom, Number(opts.zoom ?? LIQUID_GLASS_DEFAULTS.zoom));
    gl.uniform1f(loc.highlight, Number(opts.highlight ?? LIQUID_GLASS_DEFAULTS.highlight));
    gl.uniform1i(loc.transparentOutside, opts.transparentOutside ? 1 : 0);

    gl.uniform3fv(loc.c0, c0);
    gl.uniform3fv(loc.c1, c1);
    gl.uniform3fv(loc.c2, c2);
    gl.uniform3fv(loc.c3, c3);
    gl.uniform1i(loc.hasImage, hasImage ? 1 : 0);
    gl.uniform2f(loc.imageRes, imageWidth, imageHeight);
    if (hasImage && texture) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(loc.image, 0);
    }

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    dirty = false;
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastNow = 0;
  };

  const tick = (now) => {
    if (disposed || contextLost || !onScreen || !tabVisible) {
      rafId = 0;
      lastNow = 0;
      return;
    }
    const dt = lastNow ? (now - lastNow) * 0.001 : 0;
    lastNow = now;
    renderFrame(dt);

    // Keep animating continuously for glow mode; skip idle rAF ticks when still (reduced-motion or settled image)
    const pointerSettled =
      Math.abs(targetLight.x - currentLight.x) < 0.05 && Math.abs(targetLight.y - currentLight.y) < 0.05;
    if ((reducedMotion || hasImage) && pointerSettled && !dirty) {
      rafId = 0;
      lastNow = 0;
      return;
    }
    rafId = window.requestAnimationFrame(tick);
  };

  const scheduleLoop = () => {
    if (disposed || contextLost || !onScreen || !tabVisible) {
      stopLoop();
      return;
    }
    if (!rafId) {
      lastNow = 0;
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const onPointerMove = (e) => {
    if (e.pointerType === "touch") return;
    const areaRect = area.getBoundingClientRect();
    targetLight.x = e.clientX - areaRect.left;
    targetLight.y = e.clientY - areaRect.top;
    dirty = true;
    scheduleLoop();
  };

  const onVisibilityChange = () => {
    tabVisible = document.visibilityState === "visible";
    if (tabVisible) {
      dirty = true;
      scheduleLoop();
    } else {
      stopLoop();
    }
  };

  const onReducedMotionChange = () => {
    reducedMotion = reducedMotionQuery.matches;
    dirty = true;
    renderFrame(0);
    scheduleLoop();
  };

  const onScrollOrResize = () => {
    dirty = true;
    if (reducedMotion || hasImage) renderFrame(0);
    scheduleLoop();
  };

  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
    stopLoop();
    activateFallback();
  };

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      if (onScreen) {
        dirty = true;
        scheduleLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.01 }
  );
  intersectionObserver.observe(area);

  const resizeObserver = new ResizeObserver(onScrollOrResize);
  resizeObserver.observe(area);

  const mutationObserver = new MutationObserver(() => {
    scanGlassElements();
    dirty = true;
    if (reducedMotion || hasImage) renderFrame(0);
    scheduleLoop();
  });
  mutationObserver.observe(area, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-glass"] });

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  reducedMotionQuery.addEventListener("change", onReducedMotionChange);
  canvas.addEventListener("webglcontextlost", onContextLost);

  scanGlassElements();
  if (opts.image) loadImage(opts.image);
  renderFrame(0);
  if (!reducedMotion && !hasImage) scheduleLoop();

  return {
    set(next) {
      if (!next || disposed) return;
      const imageChanged = Object.prototype.hasOwnProperty.call(next, "image") && next.image !== opts.image;
      Object.assign(opts, next);
      if (imageChanged) loadImage(opts.image);
      dirty = true;
      renderFrame(0);
      scheduleLoop();
    },
    refresh() {
      if (disposed) return;
      scanGlassElements();
      dirty = true;
      renderFrame(0);
      scheduleLoop();
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onScrollOrResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);

      if (texture) gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.width = 0;
      canvas.height = 0;
      canvas.remove();

      area.removeAttribute("data-liquid-glass");
      if (modifiedPosition) area.style.position = prevInlinePosition;
      area.style.isolation = prevInlineIsolation;
    },
  };
}

export default createLiquidGlass;
