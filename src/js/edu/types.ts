/**
 * Lesson format of the EduProstir pixel animation trainer.
 *
 * A lesson is a list of steps. Each step shows one task and has a check. The
 * check reads the drawing, not the clicks, so every correct way to do the task
 * passes.
 */

/** Conditions that a step check can test. */
export type StepCheck =
  /** The canvas has this size. */
  | {
      readonly kind: "canvasSize";
      readonly width: number;
      readonly height: number;
    }
  /** The first frame has at least `min` painted pixels. */
  | { readonly kind: "paintedPixels"; readonly min: number }
  /** The drawing uses from `min` to `max` different colors. */
  | { readonly kind: "colorCount"; readonly min: number; readonly max: number }
  /** The animation has at least `min` frames. */
  | { readonly kind: "frameCount"; readonly min: number }
  /** At least `min` frames, each frame painted and different from the frame before. */
  | { readonly kind: "framesDiffer"; readonly min: number }
  /** The onion skin shows the frames before and after the current frame. */
  | { readonly kind: "onionSkin" }
  /** At least `min` frames, and the painted pixels go lower in each frame. */
  | { readonly kind: "falling"; readonly min: number }
  /** The frame rate is in the range, in frames per second. */
  | { readonly kind: "fpsRange"; readonly min: number; readonly max: number }
  /** The drawing has at least `min` layers. */
  | { readonly kind: "layerCount"; readonly min: number }
  /** The bottom layer is painted and the same in all frames; the top layer changes in each frame. */
  | { readonly kind: "stillBackground"; readonly frames: number }
  /** A loop: the last frame goes into the first with no larger change than between two frames. */
  | { readonly kind: "smoothLoop"; readonly frames: number }
  /** The first frame is the same when it is flipped left to right. */
  | { readonly kind: "mirrored" }
  /** A file of this type was downloaded in this tab. */
  | { readonly kind: "downloaded"; readonly extension: string };

export type LessonStep = {
  readonly id: string;
  /** Task text for the student (Ukrainian). `**word**` marks a button or field name. */
  readonly text: string;
  /** Extra help that the student opens with the hint button. */
  readonly hint: string;
  readonly check: StepCheck;
};

export type Lesson = {
  readonly id: string;
  readonly title: string;
  /** One line for the lesson list: what the student learns. */
  readonly summary: string;
  readonly steps: readonly LessonStep[];
};
