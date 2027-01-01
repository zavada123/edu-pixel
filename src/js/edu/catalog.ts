import type { Lesson } from "./types";

/** Canvas size of lesson 1: small enough to count pixels. */
const SMALL_CANVAS = 16;
/** Painted pixels that make a recognisable picture on the small canvas. */
const PICTURE_PIXELS = 20;
/** Painted pixels of the game hero in lesson 7. */
const HERO_PIXELS = 30;
/** The colors of a limited palette in lesson 7. */
const PALETTE_LIMIT = 4;
/** Any number of colors up to this counts as "no limit". */
const NO_COLOR_LIMIT = 100_000;
/** A frame rate that shows each frame separately. */
const SLOW_FPS = 3;
/** The frame rate range that looks smooth for pixel animation. */
const SMOOTH_FPS = { min: 8, max: 12 } as const;

export const lessons: readonly Lesson[] = [
  {
    id: "lesson1",
    title: "Полотно і пікселі",
    summary: "Розмір полотна, олівець і кольори.",
    steps: [
      {
        id: "size",
        text: "Зроби полотно **16 × 16** пікселів.",
        hint: "Праворуч натисни **Розмір**, впиши 16 у ширину й висоту і натисни **Змінити розмір**.",
        check: { kind: "canvasSize", width: SMALL_CANVAS, height: SMALL_CANVAS }
      },
      {
        id: "draw",
        text: "Намалюй **олівцем** серце або грибок: зафарбуй щонайменше 20 клітинок.",
        hint: "Олівець — перший інструмент ліворуч. Одна клітинка полотна — це один піксель.",
        check: { kind: "paintedPixels", min: PICTURE_PIXELS }
      },
      {
        id: "colors",
        text: "Додай другий колір: наприклад, обведи малюнок темнішим.",
        hint: "Клацни на квадрат **основного кольору** під інструментами і вибери новий колір.",
        check: { kind: "colorCount", min: 2, max: NO_COLOR_LIMIT }
      }
    ]
  },
  {
    id: "lesson2",
    title: "Кадри",
    summary: "Новий кадр, копія кадру і зміни між кадрами.",
    steps: [
      {
        id: "draw",
        text: "Намалюй у першому кадрі простого героя: смайлик або квітку.",
        hint: "Кадри — це стовпчик мініатюр ліворуч. Зараз там один кадр.",
        check: { kind: "paintedPixels", min: 1 }
      },
      {
        id: "copy",
        text: "Зроби **копію кадру** і зміни на ній щось: підморгни оком або нахили квітку.",
        hint: "Наведи мишу на мініатюру кадру і натисни кнопку копії. Копія з'явиться нижче.",
        check: { kind: "framesDiffer", min: 2 }
      },
      {
        id: "third",
        text: "Додай третій кадр, знову трохи інший. Подивися на рух у вікні **перегляду** праворуч угорі.",
        hint: "Кожен кадр має відрізнятися від попереднього, інакше руху не буде видно.",
        check: { kind: "framesDiffer", min: 3 }
      }
    ]
  },
  {
    id: "lesson3",
    title: "Калька",
    summary: "Калька показує сусідні кадри, щоб рух був рівним.",
    steps: [
      {
        id: "onion",
        text: "Увімкни **кальку**.",
        hint: "Кнопка з цибулинкою під вікном перегляду. Калька показує попередній і наступний кадри напівпрозорими.",
        check: { kind: "onionSkin" }
      },
      {
        id: "fall",
        text: "Намалюй м'ячик, що **падає**: 4 кадри, у кожному наступному м'ячик нижче.",
        hint: "Скопіюй кадр, зітри м'ячик і намалюй його трохи нижче. Калька покаже, де він був.",
        check: { kind: "falling", min: 4 }
      }
    ]
  },
  {
    id: "lesson4",
    title: "Частота кадрів",
    summary: "Скільки кадрів за секунду і як це змінює рух.",
    steps: [
      {
        id: "frames",
        text: "Зроби коротку анімацію з 4 різних кадрів: наприклад, квітка росте.",
        hint: "Копіюй кадр і додавай до квітки по кілька пікселів.",
        check: { kind: "framesDiffer", min: 4 }
      },
      {
        id: "slow",
        text: "Постав **3 кадри за секунду** або менше і подивися: рух смикається, видно кожен кадр.",
        hint: "Повзунок **кадрів за секунду** під вікном перегляду. Тягни його ліворуч.",
        check: { kind: "fpsRange", min: 1, max: SLOW_FPS }
      },
      {
        id: "smooth",
        text: "Тепер постав від **8 до 12 кадрів за секунду**. Рух став плавнішим?",
        hint: "Чим більше кадрів за секунду, тим плавніше рух, але для цього треба малювати більше кадрів.",
        check: { kind: "fpsRange", min: SMOOTH_FPS.min, max: SMOOTH_FPS.max }
      }
    ]
  },
  {
    id: "lesson5",
    title: "Шари: фон і герой",
    summary: "Нерухомий фон на одному шарі, рухомий герой на іншому.",
    steps: [
      {
        id: "background",
        text: "Намалюй **фон**: траву, небо чи будиночок.",
        hint: "Заливка (відерце) швидко фарбує велику площу.",
        check: { kind: "paintedPixels", min: 1 }
      },
      {
        id: "layer",
        text: "Додай **новий шар** для героя.",
        hint: "Праворуч знизу панель **Шари**: кнопка з плюсом додає шар над поточним.",
        check: { kind: "layerCount", min: 2 }
      },
      {
        id: "move",
        text: "На новому шарі намалюй героя і зроби 3 кадри, де він рухається. Фон не змінюй.",
        hint: "Копія кадру копіює всі шари. Змінюй у копіях тільки верхній шар: вибери його в панелі **Шари**.",
        check: { kind: "stillBackground", frames: 3 }
      }
    ]
  },
  {
    id: "lesson6",
    title: "Цикл",
    summary: "Анімація, що повторюється без стрибка.",
    steps: [
      {
        id: "frames",
        text: "Зроби 4 кадри: метелик махає крильми або ліхтарик блимає.",
        hint: "Кожен кадр має відрізнятися від попереднього.",
        check: { kind: "framesDiffer", min: 4 }
      },
      {
        id: "loop",
        text: "Зроби так, щоб останній кадр **плавно переходив у перший**, без стрибка.",
        hint: "Після останнього кадру перегляд знову показує перший. Останній кадр має бути схожим на перший, але не тим самим.",
        check: { kind: "smoothLoop", frames: 4 }
      }
    ]
  },
  {
    id: "lesson7",
    title: "Палітра і дзеркало",
    summary: "Спрайт героя для гри: мало кольорів і симетрія.",
    steps: [
      {
        id: "hero",
        text: "Намалюй героя для гри **дзеркальним пером**: половина малюється сама.",
        hint: "Дзеркальне перо — серед інструментів ліворуч. Малюй посередині полотна.",
        check: { kind: "paintedPixels", min: HERO_PIXELS }
      },
      {
        id: "palette",
        text: "Використай від 2 до **4 кольорів**. Так малювали героїв старих ігор.",
        hint: "Якщо кольорів забагато, перефарбуй зайві заливкою або інструментом заміни кольору.",
        check: { kind: "colorCount", min: 2, max: PALETTE_LIMIT }
      },
      {
        id: "mirror",
        text: "Перевір, що герой **симетричний**: ліва половина дзеркальна до правої.",
        hint: "Знайди піксель, який порушує симетрію, і зітри його або домалюй пару.",
        check: { kind: "mirrored" }
      }
    ]
  },
  {
    id: "lesson8",
    title: "Експорт",
    summary: "Зберігаємо анімацію як GIF і як спрайт-лист.",
    steps: [
      {
        id: "frames",
        text: "Зроби анімацію з 2 або більше різних кадрів.",
        hint: "Можна взяти будь-яку ідею з попередніх уроків.",
        check: { kind: "framesDiffer", min: 2 }
      },
      {
        id: "gif",
        text: "Збережи анімацію як **GIF**: його можна показати в месенджері чи на сайті.",
        hint: "Праворуч **Експорт**, вкладка **GIF**, кнопка **Завантажити**.",
        check: { kind: "downloaded", extension: "gif" }
      },
      {
        id: "png",
        text: "Збережи **спрайт-лист PNG**: усі кадри на одній картинці, як для гри.",
        hint: "**Експорт**, вкладка **PNG**, кнопка **Завантажити**.",
        check: { kind: "downloaded", extension: "png" }
      }
    ]
  }
];

export function findLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}

export function nextLesson(id: string): Lesson | undefined {
  const index = lessons.findIndex((lesson) => lesson.id === id);
  return index < 0 ? undefined : lessons[index + 1];
}
