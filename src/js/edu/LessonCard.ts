import { emitEduEvent } from "./bridge";
import { nextLesson } from "./catalog";
import type { Drawing } from "./drawing";
import { LESSON_LIST_HREF, lessonHref } from "./launch";
import {
  advance,
  currentStep,
  isDone,
  type LessonProgress,
  startProgress
} from "./progress";
import { markDoneAfterSync, syncInTime } from "./solved";
import { element, link, renderTaskText } from "./text";
import type { Lesson } from "./types";

/**
 * The task card of a lesson, over the editor: the current step, a hint, and
 * links to the next lesson when the lesson is done. `update` checks the
 * drawing and moves to the next steps.
 */
export class LessonCard {
  private progress: LessonProgress;
  private readonly count = element("span", "edu-lesson-count", "");
  private readonly bar = element("span", "", "");
  private readonly barBox = element("div", "edu-lesson-bar", "");
  private readonly task = element("p", "edu-lesson-task", "");
  private readonly help = element("div", "edu-lesson-help", "");

  constructor(
    parent: HTMLElement,
    private readonly lesson: Lesson
  ) {
    this.progress = startProgress(lesson);
    const card = element("aside", "edu-lesson-card", "");
    card.setAttribute("aria-live", "polite");
    card.setAttribute("aria-label", "Завдання уроку");
    const header = element("header", "", "");
    header.append(
      element("span", "edu-lesson-title", lesson.title),
      this.count
    );
    this.barBox.setAttribute("role", "progressbar");
    this.barBox.setAttribute("aria-valuemin", "0");
    this.barBox.setAttribute("aria-valuemax", String(lesson.steps.length));
    this.barBox.append(this.bar);
    card.append(header, this.barBox, this.task, this.help);
    parent.append(card);
    emitEduEvent({ type: "lesson-start", lesson: lesson.id });
    void syncInTime();
    this.render();
  }

  update(drawing: Drawing): void {
    const result = advance(this.progress, drawing);
    if (result.completed.length === 0) {
      return;
    }
    for (const step of result.completed) {
      emitEduEvent({
        type: "step-done",
        lesson: this.lesson.id,
        step: step.id,
        index: this.lesson.steps.indexOf(step)
      });
    }
    if (isDone(result.progress)) {
      emitEduEvent({ type: "lesson-done", lesson: this.lesson.id });
      markDoneAfterSync(this.lesson.id);
    }
    this.progress = result.progress;
    this.render();
  }

  private render(): void {
    const total = this.lesson.steps.length;
    const step = currentStep(this.progress);
    this.count.textContent =
      step === undefined
        ? "Готово"
        : `Крок ${this.progress.index + 1} з ${total}`;
    this.bar.style.width = `${(this.progress.index / total) * 100}%`;
    this.barBox.setAttribute("aria-valuenow", String(this.progress.index));
    if (step === undefined) {
      this.task.textContent = "Молодець! Урок пройдено.";
      this.help.replaceChildren(this.doneLinks());
      return;
    }
    renderTaskText(this.task, step.text);
    const button = element("button", "edu-lesson-hint-button", "Підказка");
    button.type = "button";
    button.addEventListener("click", () => {
      const hint = element("p", "edu-lesson-hint", "");
      renderTaskText(hint, step.hint);
      this.help.replaceChildren(hint);
    });
    this.help.replaceChildren(button);
  }

  private doneLinks(): HTMLElement {
    const nav = element("nav", "edu-lesson-links", "");
    nav.setAttribute("aria-label", "Інші уроки");
    const next = nextLesson(this.lesson.id);
    if (next !== undefined) {
      nav.append(
        link(
          "edu-lesson-next",
          lessonHref(next.id),
          `Наступний урок: ${next.title}`
        )
      );
    }
    nav.append(link("", LESSON_LIST_HREF, "Усі уроки"));
    return nav;
  }
}
