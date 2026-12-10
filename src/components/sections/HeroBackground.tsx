"use client";

import React, { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = /* glsl */ `
attribute vec2 a_position;
varying vec2 v_uv;

void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_dpr;
uniform vec2 u_mouse;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

// 2D Simplex Noise (Ashima / Gustafson, trig-free)
float snoise2(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm2(vec2 p) {
  float value = 0.0;
  value += 0.65 * snoise2(p);
  value += 0.35 * snoise2(p * 1.92 + vec2(3.7, 8.2));
  return value;
}

// Precision-safe integer-independent hash (Dave Hoskins) for fine film grain
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(clamp(aspect, 0.78, 1.85), 1.0);

  // Subtle eased cursor shift (at most 3% of field)
  p -= u_mouse * 0.03;

  // Very slow continuous time flow (0.045 in [0.03, 0.06] range)
  float t = u_time * 0.045;

  // Domain-warped smoke/silk field
  vec2 warpCoord = p * 0.72 + vec2(t * 0.58, -t * 0.26);
  vec2 qWarp = vec2(
    fbm2(warpCoord),
    fbm2(warpCoord + vec2(4.7, 1.9) + vec2(-t * 0.34, t * 0.41))
  );
  float flow = fbm2(p * 0.92 + qWarp * 0.68 + vec2(-t * 0.24, t * 0.31));

  // Exact palette (perceptual sRGB avoids neon linear bloom or purple/blue shifts)
  vec3 cBase     = vec3(0.0392, 0.0392, 0.0431); // #0A0A0B near-black
  vec3 cCharcoal = vec3(0.0902, 0.0902, 0.1020); // #17171A deep charcoal
  vec3 cEmber    = vec3(0.5412, 0.2314, 0.1176); // #8A3B1E soft ember
  vec3 cOrange   = vec3(1.0000, 0.4157, 0.1686); // #FF6A2B burnt orange

  // Dark undulating silk base across upper/mid frame (>= 85% dark budget)
  float darkFold = smoothstep(-0.42, 0.56, flow + 0.28 * qWarp.x);
  vec3 col = mix(cBase, cCharcoal, darkFold * 0.85);

  // Lower-half silk ribbon envelope: mostly below mid-screen, gentle horizontal sweep
  float lowerHalf = smoothstep(0.04, 0.24, uv.y) * (1.0 - smoothstep(0.38, 0.72, uv.y));
  float rightSweep = smoothstep(-0.35, 0.95, uv.x + 0.18 * qWarp.y);

  // Protect headline reading area (left/upper-left) for strong WCAG AA contrast on #F2F2F0
  vec2 calmDist = (uv - vec2(0.28, 0.56)) * vec2(0.95, 1.45);
  float calmMask = 1.0 - smoothstep(0.18, 0.54, length(calmDist));
  float warmthEnvelope = lowerHalf * mix(1.0, 0.22, calmMask);

  // Wide flowing silk ribbons (no hard blobs, zero bright halos)
  float waveA = (p.y + 0.20) + 0.16 * p.x + 0.28 * qWarp.y + 0.20 * flow;
  float ribbonEmber = exp(-waveA * waveA * 11.5) * (0.52 + 0.48 * smoothstep(-0.32, 0.48, flow));
  ribbonEmber *= warmthEnvelope * mix(0.65, 1.0, rightSweep);

  float waveB = (p.y + 0.26) - 0.12 * p.x + 0.24 * qWarp.x - 0.18 * flow;
  float ribbonAccent = exp(-waveB * waveB * 19.0) * (0.45 + 0.55 * smoothstep(-0.18, 0.58, qWarp.y));
  ribbonAccent *= warmthEnvelope * rightSweep;

  // Apply soft ember base, then burnt orange muted to ~35% intensity
  col = mix(col, cEmber, clamp(ribbonEmber * 0.58, 0.0, 0.58));
  col = mix(col, cOrange, clamp(ribbonAccent * 0.35, 0.0, 0.36));

  // Soft outer vignette pulling corners back to #0A0A0B
  vec2 vDelta = (uv - vec2(0.5, 0.48)) * vec2(1.04, 1.16);
  float vignette = smoothstep(0.34, 0.94, length(vDelta));
  col = mix(col, cBase, vignette * 0.64);

  // Gradient fade at the bottom edge so hero melts invisibly into #0A0A0B page ground
  float bottomFade = smoothstep(0.0, 0.24, uv.y);
  col = mix(cBase, col, bottomFade);

  // Fine film grain (~5.5% full-range opacity -> +/- 0.0275 deviation, animated at ~10fps)
  // Tempered gently on crushed blacks so #0A0A0B stays velvety without losing anti-banding dither
  float grainStep = max(1.0, floor(u_dpr + 0.5));
  vec2 grainPixel = floor(gl_FragCoord.xy / grainStep);
  float grainTick = mod(floor(u_time * 10.0), 256.0);
  float n1 = hash13(vec3(grainPixel, grainTick));
  float n2 = hash13(vec3(grainPixel + vec2(37.0, 19.0), mod(grainTick + 11.0, 256.0)));
  float grain = (n1 - n2);
  float grainFade = smoothstep(0.0, 0.08, uv.y);
  float colLuma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float darkDamp = mix(0.62, 1.0, smoothstep(0.04, 0.22, colLuma));
  col += grain * 0.0275 * darkDamp * grainFade;

  col = clamp(col, vec3(0.028, 0.028, 0.031), vec3(0.95));
  // Preserve exact #0A0A0B seam along bottom edge
  col = mix(cBase, col, smoothstep(0.0, 0.02, uv.y));

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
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

function createProgram(
  gl: WebGLRenderingContext,
  vertexSource: string,
  fragmentSource: string
): WebGLProgram | null {
  const vert = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    return null;
  }
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"fallback" | "active">("fallback");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    if (reducedMotionQuery.matches) {
      queueMicrotask(() => setMode("fallback"));
      return;
    }

    let cleanupWebGL: (() => void) | null = null;
    let cancelled = false;

    const startWebGL = () => {
      if (cancelled) return;
      const canvas = document.createElement("canvas");
    canvas.className = "hz-hero__canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    const contextOptions: WebGLContextAttributes = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    };

    const gl =
      (canvas.getContext("webgl2", contextOptions) as WebGLRenderingContext | null) ||
      (canvas.getContext("webgl", contextOptions) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl", contextOptions) as WebGLRenderingContext | null);

    if (!gl) {
      canvas.remove();
      queueMicrotask(() => setMode("fallback"));
      return;
    }

    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let timeUniform: WebGLUniformLocation | null = null;
    let resUniform: WebGLUniformLocation | null = null;
    let dprUniform: WebGLUniformLocation | null = null;
    let mouseUniform: WebGLUniformLocation | null = null;
    let positionAttr = -1;

    const setupProgram = (): boolean => {
      program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
      if (!program) return false;

      buffer = gl.createBuffer();
      if (!buffer) {
        gl.deleteProgram(program);
        program = null;
        return false;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );

      positionAttr = gl.getAttribLocation(program, "a_position");
      timeUniform = gl.getUniformLocation(program, "u_time");
      resUniform = gl.getUniformLocation(program, "u_resolution");
      dprUniform = gl.getUniformLocation(program, "u_dpr");
      mouseUniform = gl.getUniformLocation(program, "u_mouse");

      gl.useProgram(program);
      if (positionAttr >= 0) {
        gl.enableVertexAttribArray(positionAttr);
        gl.vertexAttribPointer(positionAttr, 2, gl.FLOAT, false, 0, 0);
      }
      return true;
    };

    if (!setupProgram()) {
      canvas.remove();
      queueMicrotask(() => setMode("fallback"));
      return;
    }

    let disposed: boolean = false;
    let contextLost: boolean = false;
    let isHeroVisible: boolean = true;
    let isTabVisible: boolean = document.visibilityState === "visible";
    let isReduced: boolean = false;
    let rafId = 0;
    let lastNow = 0;
    let elapsed = 0;
    let effectiveDpr = 1;

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;

      const isMobile = window.innerWidth < 768 || coarsePointerQuery.matches;
      const rawDpr = window.devicePixelRatio || 1;
      // Cap DPR at 1.5 on desktop; render at reduced resolution on mobile
      effectiveDpr = isMobile ? Math.min(rawDpr, 1) * 0.65 : Math.min(rawDpr, 1.5);

      const width = Math.max(1, Math.round(rect.width * effectiveDpr));
      const height = Math.max(1, Math.round(rect.height * effectiveDpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const drawFrame = (dt: number) => {
      if (disposed || contextLost || !program) return;

      const clampedDt = Math.min(dt, 0.05);
      elapsed += clampedDt;

      // Subtle smooth easing toward cursor (<= 3% displacement applied in shader)
      const ease = 1 - Math.exp(-clampedDt * 4.5);
      currentMouse.x += (targetMouse.x - currentMouse.x) * ease;
      currentMouse.y += (targetMouse.y - currentMouse.y) * ease;

      gl.useProgram(program);
      if (timeUniform) gl.uniform1f(timeUniform, elapsed);
      if (resUniform) gl.uniform2f(resUniform, canvas.width, canvas.height);
      if (dprUniform) gl.uniform1f(dprUniform, effectiveDpr);
      if (mouseUniform) gl.uniform2f(mouseUniform, currentMouse.x, currentMouse.y);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastNow = 0;
    };

    const tick = (now: number) => {
      if (disposed || contextLost || !isHeroVisible || !isTabVisible || isReduced) {
        rafId = 0;
        lastNow = 0;
        return;
      }
      const dt = lastNow ? (now - lastNow) * 0.001 : 0;
      lastNow = now;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (disposed || contextLost || isReduced) {
        stopLoop();
        setMode("fallback");
        return;
      }
      if (isHeroVisible && isTabVisible) {
        setMode("active");
        if (!rafId) {
          lastNow = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    // Draw initial frame before revealing WebGL canvas
    updateSize();
    drawFrame(0);
    queueMicrotask(() => setMode("active"));

    const heroSection = container.closest("section") || container;
    const resizeObserver = new ResizeObserver(() => {
      if (disposed || contextLost) return;
      updateSize();
      drawFrame(0);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(heroSection);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      syncLoop();
    };

    const onReducedMotionChange = () => {
      isReduced = reducedMotionQuery.matches;
      syncLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (coarsePointerQuery.matches || e.pointerType === "touch") return;
      const rect = heroSection.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.x = Math.max(-1, Math.min(1, nx));
      targetMouse.y = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      targetMouse.x = 0;
      targetMouse.y = 0;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
      setMode("fallback");
    };

    const onContextRestored = () => {
      if (disposed) return;
      contextLost = false;
      if (setupProgram()) {
        updateSize();
        drawFrame(0);
        syncLoop();
      } else {
        setMode("fallback");
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotionQuery.addEventListener("change", onReducedMotionChange);
    heroSection.addEventListener("pointermove", onPointerMove, { passive: true });
    heroSection.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    syncLoop();

    cleanupWebGL = () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
      heroSection.removeEventListener("pointermove", onPointerMove);
      heroSection.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.width = 0;
      canvas.height = 0;
      canvas.remove();
    };
    };

    let started = false;
    const triggerStart = () => {
      if (started || cancelled) return;
      started = true;
      startWebGL();
    };

    const events = ["pointermove", "scroll", "keydown", "touchstart"] as const;
    events.forEach((ev) => window.addEventListener(ev, triggerStart, { once: true, passive: true }));
    const idleHandle = window.setTimeout(triggerStart, 5000);

    return () => {
      cancelled = true;
      window.clearTimeout(idleHandle);
      events.forEach((ev) => window.removeEventListener(ev, triggerStart));
      cleanupWebGL?.();
    };
  }, []);

  return (
    <div ref={containerRef} className="hz-hero__bg" data-webgl={mode} aria-hidden="true">
      <div className="hz-hero__fallback" />
      <svg className="hz-hero__grain" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <defs>
          <filter id="hz-hero-noise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.7" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#hz-hero-noise)" />
      </svg>
    </div>
  );
}
