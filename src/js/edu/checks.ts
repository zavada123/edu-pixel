import type { Drawing } from "./drawing";
import type { StepCheck } from "./types";

/** The alpha channel of a pixel: the highest byte of the 32-bit value. */
const ALPHA_SHIFT = 24;

const isPainted = (pixel: number): boolean => pixel >>> ALPHA_SHIFT !== 0;

const frameCount = (drawing: Drawing): number => drawing.layers[0]?.length ?? 0;

/** The frame as the viewer sees it: each painted pixel of a higher layer covers the layers below. */
export function mergedFrame(drawing: Drawing, index: number): Uint32Array {
  const merged = new Uint32Array(drawing.width * drawing.height);
  for (const layer of drawing.layers) {
    const frame = layer[index];
    if (frame === undefined) {
      continue;
    }
    frame.forEach((pixel, i) => {
      if (isPainted(pixel)) {
        merged[i] = pixel;
      }
    });
  }
  return merged;
}

const mergedFrames = (drawing: Drawing): Uint32Array[] =>
  Array.from({ length: frameCount(drawing) }, (_, index) =>
    mergedFrame(drawing, index)
  );

const paintedCount = (frame: Uint32Array): number =>
  frame.filter(isPainted).length;

/** The number of pixels that are not the same in the two frames. */
export function difference(a: Uint32Array, b: Uint32Array): number {
  let count = 0;
  a.forEach((pixel, i) => {
    if (pixel !== b[i]) {
      count += 1;
    }
  });
  return count;
}

function colorCount(drawing: Drawing): number {
  const colors = new Set<number>();
  for (const layer of drawing.layers) {
    for (const frame of layer) {
      frame.forEach((pixel) => {
        if (isPainted(pixel)) {
          colors.add(pixel);
        }
      });
    }
  }
  return colors.size;
}

/** The differences between each frame and the frame after it. */
const neighbourDifferences = (frames: readonly Uint32Array[]): number[] =>
  frames.slice(1).map((frame, i) => difference(frames[i] ?? frame, frame));

function framesDiffer(drawing: Drawing, min: number): boolean {
  const frames = mergedFrames(drawing);
  return (
    frames.length >= min &&
    frames.every((frame) => paintedCount(frame) > 0) &&
    neighbourDifferences(frames).every((count) => count > 0)
  );
}

/** The mean row of the painted pixels of a frame, or -1 for an empty frame. */
function meanRow(frame: Uint32Array, width: number): number {
  let sum = 0;
  let count = 0;
  frame.forEach((pixel, i) => {
    if (!isPainted(pixel)) {
      return;
    }
    sum += Math.floor(i / width);
    count += 1;
  });
  return count === 0 ? -1 : sum / count;
}

function falling(drawing: Drawing, min: number): boolean {
  const rows = mergedFrames(drawing).map((frame) =>
    meanRow(frame, drawing.width)
  );
  return (
    rows.length >= min &&
    rows.every((row) => row >= 0) &&
    rows.slice(1).every((row, i) => row > (rows[i] ?? row))
  );
}

function stillBackground(drawing: Drawing, frames: number): boolean {
  const bottom = drawing.layers[0];
  const top = drawing.layers[drawing.layers.length - 1];
  if (drawing.layers.length < 2 || bottom === undefined || top === undefined) {
    return false;
  }
  const first = bottom[0];
  return (
    first !== undefined &&
    bottom.length >= frames &&
    paintedCount(first) > 0 &&
    bottom.every((frame) => difference(frame, first) === 0) &&
    top.every((frame) => paintedCount(frame) > 0) &&
    neighbourDifferences(top).every((count) => count > 0)
  );
}

function smoothLoop(drawing: Drawing, frames: number): boolean {
  const all = mergedFrames(drawing);
  const first = all[0];
  const last = all[all.length - 1];
  if (
    !framesDiffer(drawing, frames) ||
    first === undefined ||
    last === undefined
  ) {
    return false;
  }
  const seam = difference(last, first);
  return seam > 0 && seam <= Math.max(...neighbourDifferences(all));
}

function mirrored(drawing: Drawing): boolean {
  const frame = mergedFrame(drawing, 0);
  const { width } = drawing;
  return (
    paintedCount(frame) > 0 &&
    frame.every((pixel, i) => {
      const row = Math.floor(i / width);
      const column = i % width;
      return pixel === frame[row * width + (width - 1 - column)];
    })
  );
}

/** True when the drawing meets the step condition. */
export function passes(check: StepCheck, drawing: Drawing): boolean {
  switch (check.kind) {
    case "canvasSize":
      return drawing.width === check.width && drawing.height === check.height;
    case "paintedPixels":
      return paintedCount(mergedFrame(drawing, 0)) >= check.min;
    case "colorCount": {
      const count = colorCount(drawing);
      return count >= check.min && count <= check.max;
    }
    case "frameCount":
      return frameCount(drawing) >= check.min;
    case "framesDiffer":
      return framesDiffer(drawing, check.min);
    case "onionSkin":
      return drawing.onionSkin;
    case "falling":
      return falling(drawing, check.min);
    case "fpsRange":
      return drawing.fps >= check.min && drawing.fps <= check.max;
    case "layerCount":
      return drawing.layers.length >= check.min;
    case "stillBackground":
      return stillBackground(drawing, check.frames);
    case "smoothLoop":
      return smoothLoop(drawing, check.frames);
    case "mirrored":
      return mirrored(drawing);
    case "downloaded":
      return drawing.downloads.some((name) =>
        name.toLowerCase().endsWith("." + check.extension)
      );
  }
}
