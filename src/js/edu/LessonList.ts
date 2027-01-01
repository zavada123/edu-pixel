import { lessons } from "./catalog";
import { FREE_LESSON, lessonHref, SITE_TRAINERS_HREF } from "./launch";
import { loadDone, syncInTime } from "./solved";
import { element, link } from "./text";

function lessonItem(index: number, passed: boolean): HTMLElement {
  const lesson = lessons[index];
  const item = element("li", "", "");
  if (lesson === undefined) {
    return item;
  }
  const anchor = link(
    passed ? "edu-lesson-item edu-lesson-item-done" : "edu-lesson-item",
    lessonHref(lesson.id),
    ""
  );
  const number = element(
    "span",
    "edu-lesson-item-number",
    passed ? "✓" : String(index + 1)
  );
  number.setAttribute("aria-hidden", "true");
  const text = element("span", "edu-lesson-item-text", "");
  text.append(
    element(
      "span",
      "edu-lesson-item-title",
      `Урок ${index + 1}. ${lesson.title}`
    ),
    element("span", "edu-lesson-item-summary", lesson.summary)
  );
  anchor.append(number, text);
  if (passed) {
    anchor.append(element("span", "edu-lesson-item-badge", "Пройдено"));
  }
  item.append(anchor);
  return item;
}

function renderList(main: HTMLElement, done: readonly string[]): void {
  const header = element("header", "edu-lesson-list-header", "");
  const passed = lessons.filter((lesson) => done.includes(lesson.id)).length;
  header.append(
    link("edu-lesson-list-site", SITE_TRAINERS_HREF, "← Усі тренажери"),
    element("h1", "", "Піксельна анімація"),
    element(
      "p",
      "",
      "Малюй по пікселях і оживляй малюнки кадр за кадром. Кожен урок дає одне завдання за раз і перевіряє результат сам. Малюнки не виходять з твого комп'ютера."
    ),
    element(
      "p",
      "edu-lesson-list-count",
      `Пройдено ${passed} з ${lessons.length}`
    )
  );
  const list = element("ol", "edu-lesson-list-items", "");
  list.append(
    ...lessons.map((lesson, index) =>
      lessonItem(index, done.includes(lesson.id))
    )
  );
  main.replaceChildren(
    header,
    list,
    link(
      "edu-lesson-free",
      lessonHref(FREE_LESSON),
      "Вільне малювання: редактор без завдань"
    )
  );
}

/** The first screen of the trainer (`/pixel/` with no lesson): the lessons in order and the free mode. */
export function showLessonList(parent: HTMLElement): void {
  const main = element("main", "edu-lesson-list", "");
  parent.append(main);
  renderList(main, loadDone());
  void syncInTime().then(() => renderList(main, loadDone()));
}
