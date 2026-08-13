"use client";


const cache: HTMLImageElement[] = [];
let inflight: Promise<HTMLImageElement[]> | null = null;

let settled = 0;
let total = 0;
const listeners = new Set<(ratio: number) => void>();

const broadcast = () => {
  const ratio = total ? settled / total : 0;
  listeners.forEach((fn) => fn(ratio));
};

type FrameSet = "lo" | "hi" | "xl";

/**
 * Hard ceiling on the canvas backing store. Fill rate is paid on every scroll
 * tick, and past this width the extra pixels are invisible on a canvas that is
 * showing downsampled footage anyway. Uncapped, a 2x display asked for a
 * 2880-wide store and the scrub fell to ~34fps.
 */
const MAX_CANVAS_WIDTH = 2048;

/** The width the canvas will actually be — the number that governs both cost
 *  and how much source resolution is worth downloading. */
export function targetCanvasWidth() {
  if (typeof window === "undefined") return 1440;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  return Math.min(window.innerWidth * dpr, MAX_CANVAS_WIDTH);
}

function chooseSet(): FrameSet {
  if (typeof window === "undefined") return "hi";

  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  if (conn?.saveData) return "lo";

  // Matched to the canvas, not the screen. Sending a 2560 source to a
  // 2048 canvas costs bandwidth and per-frame scaling for no visible gain.
  const width = targetCanvasWidth();
  if (width < 900) return "lo";
  if (width < 2100) return "hi";
  return "xl";
}

let setName: FrameSet | null = null;

export const framePath = (i: number) => {
  if (!setName) setName = chooseSet();
  return `/seq/${setName}/f_${String(i + 1).padStart(3, "0")}.webp`;
};

export function loadFrames(
  count: number,
  onProgress?: (ratio: number) => void,
): Promise<HTMLImageElement[]> {
  if (onProgress) {
    listeners.add(onProgress);
    onProgress(cache.length === count ? 1 : total ? settled / total : 0);
  }

  if (cache.length === count) {
    onProgress?.(1);
    return Promise.resolve(cache);
  }
  if (inflight) return inflight;

  settled = 0;
  total = count;

  inflight = Promise.all(
    Array.from({ length: count }, (_, i) => {
      return new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        const settle = () => {
          settled += 1;
          broadcast();
          resolve(img);
        };
        img.onload = () => {
          // Decode now, off the scroll path. Without this the first draw of
          // each frame decodes synchronously mid-scrub, which is what produced
          // the long tasks.
          if (typeof img.decode === "function") {
            img.decode().then(settle, settle);
          } else {
            settle();
          }
        };
        img.onerror = settle;
        img.src = framePath(i);
      });
    }),
  ).then((images) => {
    cache.length = 0;
    cache.push(...images);
    listeners.clear();
    return cache;
  });

  return inflight;
}

export function offProgress(fn: (ratio: number) => void) {
  listeners.delete(fn);
}

/* The 2d context is fetched once. getContext on every draw is not free, and
   this runs on every scroll tick. */
const contexts = new WeakMap<HTMLCanvasElement, CanvasRenderingContext2D>();

function contextFor(canvas: HTMLCanvasElement) {
  let ctx = contexts.get(canvas);
  if (!ctx) {
    const next = canvas.getContext("2d", { alpha: false });
    if (!next) return null;
    // Nothing here is scaled up, and 'high' resampling on a 2560→1440
    // downscale every frame was the single most expensive thing in the scrub.
    next.imageSmoothingEnabled = true;
    next.imageSmoothingQuality = "low";
    ctx = next;
    contexts.set(canvas, ctx);
  }
  return ctx;
}

export function drawFrame(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement | undefined,
) {
  const ctx = contextFor(canvas);
  if (!ctx || !img || !img.naturalWidth) return;

  const { width, height } = canvas;
  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;

  // The frame is opaque and covers the canvas, so clearRect is redundant work.
  ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
}

/**
 * Sizes the backing store. DPR is capped at 1.5 rather than 2: the canvas is
 * already downsampling a 2560-wide source, so a larger store buys no visible
 * detail and costs fill rate on every single scroll tick.
 */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  // Scale to the capped width and keep the element's aspect ratio.
  const scale = Math.min(
    Math.min(window.devicePixelRatio || 1, 2),
    MAX_CANVAS_WIDTH / rect.width,
  );
  canvas.width = Math.round(rect.width * scale);
  canvas.height = Math.round(rect.height * scale);
  // Resizing a canvas resets its context state, so re-apply it.
  contexts.delete(canvas);
}
