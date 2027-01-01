import { passes } from "./checks";
import type { Drawing } from "./drawing";
import type { Lesson, LessonStep } from "./types";

/** Where the student is in a lesson. `index === lesson.steps.length` means the lesson is done. */
export type LessonProgress = {
  readonly lesson: Lesson;
  readonly index: number;
};

export type Advance = {
  readonly progress: LessonProgress;
  readonly completed: readonly LessonStep[];
};

export function startProgress(lesson: Lesson): LessonProgress {
  return { lesson, index: 0 };
}

export function isDone(progress: LessonProgress): boolean {
  return progress.index >= progress.lesson.steps.length;
}

export function currentStep(progress: LessonProgress): LessonStep | undefined {
  return progress.lesson.steps[progress.index];
}

/** Moves past every step whose check passes now, in order. Returns the steps completed by this call. */
export function advance(progress: LessonProgress, drawing: Drawing): Advance {
  const completed: LessonStep[] = [];
  let index = progress.index;
  for (
    let step = progress.lesson.steps[index];
    step !== undefined && passes(step.check, drawing);
    step = progress.lesson.steps[index]
  ) {
    completed.push(step);
    index += 1;
  }
  return {
    progress: index === progress.index ? progress : { ...progress, index },
    completed
  };
}
