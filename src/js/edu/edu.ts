import { Events } from "@/Events";
import type { JQueryEvent } from "@/lib/jquery-1.8.0";
import { readDrawing } from "./drawing";
import { LessonCard } from "./LessonCard";
import { showLessonList } from "./LessonList";
import { pageMode } from "./launch";

/** Editor events after which the drawing may meet a new step. */
const CHANGE_EVENTS = [
  Events.PISKEL_RESET,
  Events.PISKEL_SAVE_STATE,
  Events.HISTORY_STATE_LOADED,
  Events.FRAME_SIZE_CHANGED,
  Events.FPS_CHANGED,
  Events.USER_SETTINGS_CHANGED,
  Events.FILE_DOWNLOADED
] as const;

/** A check runs at most once per this delay, after the last change. */
const CHECK_DELAY_MS = 150;

function startLesson(card: LessonCard): void {
  const downloads: string[] = [];
  let timer: number | undefined;
  const check = (): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(
      () => card.update(readDrawing(downloads)),
      CHECK_DELAY_MS
    );
  };
  $.subscribe(Events.FILE_DOWNLOADED, (_event: JQueryEvent, name: string) => {
    downloads.push(name);
  });
  for (const name of CHANGE_EVENTS) {
    $.subscribe(name, check);
  }
  check();
}

/** The lesson layer of EduProstir: the lesson list, the task card of a lesson, or nothing in the free mode. */
export function initEdu(): void {
  const mode = pageMode(window.location.search);
  switch (mode._tag) {
    case "List":
      showLessonList(document.body);
      return;
    case "Free":
      return;
    case "Lesson":
      startLesson(new LessonCard(document.body, mode.lesson));
      return;
  }
}
