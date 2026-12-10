"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __momentsManual?: boolean;
    tasteBackgrounds?: { detect: () => void };
  }
}

type FxController = {
  destroy?: () => void;
  pause?: () => void;
  resume?: () => void;
  params?: { speed?: number };
};

type FxModule = {
  mountAll: (root?: Document | Element, palette?: unknown) => Promise<unknown[]>;
  mount: (el: Element, id: string, opts?: Record<string, unknown>) => Promise<FxController>;
  unmountAll: (root?: Document | Element) => void;
  get: (el: Element) => FxController | null;
  readPalette: (el: Element) => Record<string, string>;
  load: (id: string) => Promise<unknown>;
};

type UiModule = {
  startAll: (root?: Document | Element) => Promise<unknown>;
  grounds: (root: Document | Element, fx: FxModule, opts?: { skip?: (el: Element) => boolean }) => Promise<unknown>;
  pausable: (box: Element, ctl: FxController) => void;
};

type DiagramModule = {
  auto: (root?: Document | Element) => unknown;
};

type MotionModule = {
  refresh: () => void;
};

type LayoutModule = {
  init: () => void;
};

type MomentsModule = {
  mountAll: (root?: Document | Element) => Promise<unknown>;
  unmountAll: (root?: Document | Element) => void;
};

const importAsset = <T,>(path: string): Promise<T> =>
  import(/* webpackIgnore: true */ `${window.location.origin}${path}`).then((m) => (m.default ?? m) as T);

const GROUNDS = ["sand", "sky", "sage"] as const;

function rgb(v: string): [number, number, number] | null {
  const m = v.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

function hex(c: [number, number, number]): string {
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function syncTone() {
  const root = document.documentElement;
  const c = rgb(getComputedStyle(root).getPropertyValue("--p-bg"));
  if (!c) return;
  const lin = (v: number) => {
    const n = v / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  root.dataset.tone = lum < 0.18 ? "dark" : "light";
  root.dataset.mode = lum < 0.18 ? "dark" : "light";
}

function lightGrounds() {
  const html = document.documentElement;
  if (!html.dataset.ground) {
    const first = document.querySelector<HTMLElement>(".card [data-fx], .frame [data-fx], .frame[data-fx]");
    const root = getComputedStyle(html);
    const key = `${root.getPropertyValue("--p-bg")}${root.getPropertyValue("--p-accent")}`.replace(/\s/g, "");
    let h = 0;
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    html.dataset.ground = first?.dataset.fx === "painterly-landscape" ? "painting" : GROUNDS[h % GROUNDS.length];
  }
  const cs = getComputedStyle(html);
  const t = (k: string) => cs.getPropertyValue(`--ground-${k}`).trim();
  const ground = {
    bg: t("bg"),
    surface: t("surface"),
    ink: t("ink"),
    muted: t("muted"),
    accent: t("accent"),
  };

  document.querySelectorAll<HTMLElement>("[data-fx]").forEach((el) => {
    if (el.dataset.fxPalette) return;
    const band = el.matches(".frame--cta > .frame__fx");
    if (!band && !el.matches(".panel, .panel__screen, .frame")) return;
    const hue = rgb(getComputedStyle(el).getPropertyValue("--hue"));
    el.dataset.fxPalette = JSON.stringify({
      ...ground,
      ...(hue ? { accent: hex(hue) } : {}),
    });
    if (!band && ground.bg) el.style.backgroundColor = ground.bg;
  });
}

function scanGuards() {
  const html = document.documentElement;
  delete html.dataset.placeholders;
  delete html.dataset.fxRepeat;
  document.querySelectorAll("[data-placeholder]").forEach((el) => el.removeAttribute("data-placeholder"));

  const pattern =
    /\[[^\]\n]{1,60}\]|\((?:sample|placeholder|example)[^)]{0,30}\)|\bsample (?:figure|price|name|quote|number|photo|page)s?\b|\bplaceholder\b|\bnames and figures\b|\b(?:are|is) (?:examples?|illustrative|invented)\b|\bfor illustration\b|\b(?:made|drawn|rendered) in code\b|\bphotographs? (?:follow|to follow|coming)\b|\bto be replaced\b|[\w.+-]+@[\w-]+\.example\b|\bwww\.[\w-]+\.example\b/i;

  let count = 0;
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest("script, style, template, noscript")
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  for (let t = walk.nextNode(); t; t = walk.nextNode()) {
    if (pattern.test(t.textContent || "") && t.parentElement) {
      t.parentElement.setAttribute("data-placeholder", "");
      count++;
    }
  }
  document.querySelectorAll<HTMLImageElement>("img[alt]").forEach((img) => {
    if (pattern.test(img.alt)) {
      img.setAttribute("data-placeholder", "");
      count++;
    }
  });
  if (count) html.dataset.placeholders = String(count);

  const seen = new Map<string, Set<Element>>();
  document.querySelectorAll<HTMLElement>("[data-fx]").forEach((el) => {
    if (el.closest(".nav")) return;
    const sec = el.closest("section, footer") || el;
    const id = el.dataset.fx || "";
    if (!seen.has(id)) seen.set(id, new Set());
    seen.get(id)?.add(sec);
  });
  const repeat = [...seen].filter(([, set]) => set.size > 2).map(([id]) => id);
  if (repeat.length) html.dataset.fxRepeat = repeat.join(" ");
}

function wireGlows(fx: FxModule, els: HTMLElement[], cleanups: Array<() => void>) {
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const el of els) {
    let busy = false;
    const lap = async () => {
      if (busy || reduced()) return;
      busy = true;
      try {
        let params = {};
        try {
          params = JSON.parse(el.dataset.glowParams || "{}");
        } catch {
          params = {};
        }
        const id = el.dataset.glow;
        if (!id) return;
        const c = await fx.mount(el, id, { palette: fx.readPalette(el), params, seed: 2 });
        const rect = el.getBoundingClientRect();
        const per = 2 * (rect.width + rect.height);
        await new Promise((res) =>
          setTimeout(res, (per / Math.max(40, Math.min(c.params?.speed || 400, per / 4))) * 1000)
        );
        el.classList.add("is-fading");
        await new Promise((res) => setTimeout(res, 650));
        c.destroy?.();
      } catch {
        /* ignore cleanup */
      }
      el.classList.remove("is-fading");
      busy = false;
    };
    el.addEventListener("pointerenter", lap);
    el.addEventListener("focusin", lap);
    cleanups.push(() => {
      el.removeEventListener("pointerenter", lap);
      el.removeEventListener("focusin", lap);
    });
    if (el.dataset.glow) fx.load(el.dataset.glow).catch(() => {});
  }
}

export function KitRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    const cleanups: Array<() => void> = [];
    const html = document.documentElement;
    window.__momentsManual = true;
    delete html.dataset.ready;
    delete html.dataset.momentsReady;
    delete html.dataset.momentsOver;
    delete html.dataset.momentsRepeat;

    let fxMod: FxModule | null = null;
    let momentsMod: MomentsModule | null = null;

    async function boot() {
      syncTone();
      window.tasteBackgrounds?.detect?.();

      document.querySelectorAll<HTMLElement>('[data-fx="edge-glow"]').forEach((el) => {
        el.dataset.glow = "edge-glow";
        if (el.dataset.fxParams && !el.dataset.glowParams) el.dataset.glowParams = el.dataset.fxParams;
        el.removeAttribute("data-fx");
      });

      const grounds = [...document.querySelectorAll<HTMLElement>("[data-fx]")];
      const glows = [...document.querySelectorAll<HTMLElement>("[data-glow]")];
      const hasDiagrams = !!document.querySelector("[data-diagram]");
      const hasMoments = !!document.querySelector("[data-moment]");

      const phone = window.matchMedia("(max-width: 639px)").matches;
      const box = (el: Element) => el.closest(".frame, .panel__screen, .panel") || el;
      const moving = phone
        ? []
        : grounds.filter((el) => el.closest(".hero, .section--hero") && !box(el).querySelector("[data-print], [data-scene]"));
      const liveSet = new Set(moving);
      const isLive = (el: Element) => liveSet.has(el as HTMLElement);

      const [fx, ui, dg, motion, layout, moments] = await Promise.all([
        grounds.length || glows.length ? importAsset<FxModule>("/assets/effects/fx.js") : Promise.resolve(null),
        importAsset<UiModule>("/assets/ui/ui.js"),
        hasDiagrams ? importAsset<DiagramModule>("/assets/diagrams/diagram.js") : Promise.resolve(null),
        importAsset<MotionModule>("/assets/motion/motion.js"),
        importAsset<LayoutModule>("/assets/layout/layout.js"),
        hasMoments ? importAsset<MomentsModule>("/assets/moments/moments.js") : Promise.resolve(null),
      ]);

      if (cancelled) return;
      fxMod = fx;
      momentsMod = moments;

      document
        .querySelectorAll<HTMLElement>("[data-ui-load], [data-ui]")
        .forEach((el) => {
          const loops = !phone && !!el.closest("[data-ui-loop], [data-ui-cycles]");
          if (!loops) el.setAttribute("data-ui-still", "");
          else el.removeAttribute("data-ui-still");
        });

      if (fx) lightGrounds();

      await Promise.all([
        fx ? Promise.all(moving.map((el) => fx.mountAll(el))) : Promise.resolve(),
        fx && grounds.length ? ui.grounds(document, fx, { skip: isLive }) : Promise.resolve(),
        ui.startAll(document),
      ]);

      if (cancelled) return;

      if (fx) {
        moving.forEach((el) => {
          const ctrl = fx.get(el);
          if (!ctrl) return;
          const collage = el.closest(".ly-collage");
          if (collage) {
            const setEl = el.closest(".ly-collage__set");
            const syncOrbWithCollage = () => {
              const pausedByCollage = collage.classList.contains("is-paused");
              const visibleSet = !setEl || setEl.classList.contains("is-on");
              if (pausedByCollage || !visibleSet) ctrl.pause?.();
              else ctrl.resume?.();
            };
            const obs = new MutationObserver(syncOrbWithCollage);
            obs.observe(collage, { attributes: true, attributeFilter: ["class"] });
            if (setEl) obs.observe(setEl, { attributes: true, attributeFilter: ["class"] });
            cleanups.push(() => obs.disconnect());
            syncOrbWithCollage();
          } else {
            ui.pausable(el.closest(".panel__screen, .panel, .frame") || el, ctrl);
          }
        });
        if (glows.length) wireGlows(fx, glows, cleanups);
      }

      if (dg) dg.auto(document);
      layout.init();
      motion.refresh();
      if (moments) await moments.mountAll(document);

      scanGuards();
      document.documentElement.dataset.ready = "1";

      // Promote lazy images to eager after boot so clipped/below-fold fragments draw cleanly while HTML source preserves loading="lazy"
      const imgs = [...document.querySelectorAll<HTMLImageElement>("img")];
      imgs.forEach((img) => {
        if (img.loading === "lazy") img.loading = "eager";
        if (img.complete && img.getAttribute("src") && !img.naturalWidth) {
          img.decode().catch(() => {});
        }
      });
    }

    const runBoot = () => {
      boot().catch((err) => {
        console.warn("KitRuntime:", err);
        document.documentElement.dataset.ready = "1";
      });
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle
      ? window.requestIdleCallback(runBoot, { timeout: 1200 })
      : window.setTimeout(runBoot, 250);

    return () => {
      cancelled = true;
      if (hasIdle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(handle);
      } else {
        window.clearTimeout(handle);
      }
      cleanups.forEach((fn) => fn());
      try {
        momentsMod?.unmountAll(document);
      } catch {
        /* ignore cleanup */
      }
      try {
        fxMod?.unmountAll(document);
      } catch {
        /* ignore cleanup */
      }
    };
  }, [pathname]);

  return null;
}
