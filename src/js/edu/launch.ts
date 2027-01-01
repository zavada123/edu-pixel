import { findLesson } from "./catalog";
import type { Lesson } from "./types";

/** Page parameter of a lesson: `?lesson=lesson1`. */
export const LESSON_PARAM = "lesson";
/** `?lesson=free`: the editor with no task. */
export const FREE_LESSON = "free";
/** The address of the lesson list, relative to the trainer page (`/pixel/`). */
export const LESSON_LIST_HREF = "./";
/** The trainer catalog of the site. */
export const SITE_TRAINERS_HREF = "/trainers";

/** What the page shows, from its address. */
export type PageMode =
  | { readonly _tag: "List" }
  | { readonly _tag: "Free" }
  | { readonly _tag: "Lesson"; readonly lesson: Lesson };

/** Address of a lesson, relative to the trainer page: it keeps the base path of the site. */
export function lessonHref(id: string): string {
  return `./?${LESSON_PARAM}=${encodeURIComponent(id)}`;
}

/** `/pixel/` is the lesson list; `?lesson=free` and an unknown lesson open the editor with no task. */
export function pageMode(search: string): PageMode {
  const id = new URLSearchParams(search).get(LESSON_PARAM);
  if (id === null) {
    return { _tag: "List" };
  }
  const lesson = findLesson(id);
  return lesson === undefined ? { _tag: "Free" } : { _tag: "Lesson", lesson };
}
