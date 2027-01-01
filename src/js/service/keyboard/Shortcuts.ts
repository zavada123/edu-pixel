export type ShortcutCategory =
  | "TOOL"
  | "SELECTION"
  | "MISC"
  | "STORAGE"
  | "COLOR";
import { FORBIDDEN_KEYS, Shortcut } from "./Shortcut";

const createShortcut = function (
  id: string,
  description: string,
  defaultKey: string | string[],
  displayKey?: string
): Shortcut {
  return new Shortcut(id, description, defaultKey, displayKey);
};

export type ShortcutsDefinition = {
  FORBIDDEN_KEYS: string[];
  TOOL: Record<string, Shortcut>;
  SELECTION: Record<string, Shortcut>;
  MISC: Record<string, Shortcut>;
  STORAGE: Record<string, Shortcut>;
  COLOR: Record<string, Shortcut>;
  CATEGORIES: ShortcutCategory[];
};

export const Shortcuts: ShortcutsDefinition = {
  FORBIDDEN_KEYS: FORBIDDEN_KEYS,

  /**
   * Syntax : createShortcut(id, description, default key(s))
   */
  TOOL: {
    PEN: createShortcut("tool-pen", "Олівець", "P"),
    MIRROR_PEN: createShortcut(
      "tool-vertical-mirror-pen",
      "Vertical mirror pen tool",
      "V"
    ),
    PAINT_BUCKET: createShortcut("tool-paint-bucket", "Заливка", "B"),
    COLORSWAP: createShortcut("tool-colorswap", "Заміна кольору", "A"),
    ERASER: createShortcut("tool-eraser", "Гумка", "E"),
    STROKE: createShortcut("tool-stroke", "Лінія", "L"),
    RECTANGLE: createShortcut("tool-rectangle", "Прямокутник", "R"),
    CIRCLE: createShortcut("tool-circle", "Коло", "C"),
    MOVE: createShortcut("tool-move", "Переміщення", "M"),
    SHAPE_SELECT: createShortcut("tool-shape-select", "Виділення фігури", "Z"),
    RECTANGLE_SELECT: createShortcut(
      "tool-rectangle-select",
      "Прямокутне виділення",
      "S"
    ),
    LASSO_SELECT: createShortcut(
      "tool-lasso-select",
      "Довільне виділення",
      "H"
    ),
    LIGHTEN: createShortcut("tool-lighten", "Освітлення", "U"),
    DITHERING: createShortcut("tool-dithering", "Шахова заливка", "T"),
    COLORPICKER: createShortcut("tool-colorpicker", "Піпетка", "O")
  },

  SELECTION: {
    CUT: createShortcut("selection-cut", "Вирізати виділене", "ctrl+X"),
    COPY: createShortcut("selection-copy", "Копіювати виділене", "ctrl+C"),
    PASTE: createShortcut("selection-paste", "Вставити", "ctrl+V"),
    DELETE: createShortcut("selection-delete", "Видалити виділене", [
      "DEL",
      "BACK"
    ]),
    COMMIT: createShortcut("selection-commit", "Застосувати виділення", [
      "ENTER"
    ])
  },

  MISC: {
    RESET_ZOOM: createShortcut("reset-zoom", "Звичайний масштаб", "0"),
    INCREASE_ZOOM: createShortcut("increase-zoom", "Збільшити", "+"),
    DECREASE_ZOOM: createShortcut("decrease-zoom", "Зменшити", "-"),
    INCREASE_PENSIZE: createShortcut(
      "increase-pensize",
      "Increase pen size",
      "]"
    ),
    DECREASE_PENSIZE: createShortcut(
      "decrease-pensize",
      "Decrease pen size",
      "["
    ),
    UNDO: createShortcut("undo", "Скасувати", "ctrl+Z"),
    REDO: createShortcut("redo", "Повторити", ["ctrl+Y", "ctrl+shift+Z"]),
    PREVIOUS_FRAME: createShortcut("previous-frame", "Попередній кадр", "up"),
    NEXT_FRAME: createShortcut("next-frame", "Наступний кадр", "down"),
    NEW_FRAME: createShortcut("new-frame", "Новий порожній кадр", "N"),
    DUPLICATE_FRAME: createShortcut(
      "duplicate-frame",
      "Копія кадру",
      "shift+N"
    ),
    CHEATSHEET: createShortcut("cheatsheet", "Гарячі клавіші", [
      "?",
      "shift+?"
    ]),
    X1_PREVIEW: createShortcut(
      "x1-preview",
      "Select original size preview",
      "alt+1"
    ),
    BEST_PREVIEW: createShortcut(
      "best-preview",
      "Select best size preview",
      "alt+2"
    ),
    FULL_PREVIEW: createShortcut(
      "full-preview",
      "Select full size preview",
      "alt+3"
    ),
    ONION_SKIN: createShortcut(
      "onion-skin",
      "Калька (показати сусідні кадри)",
      "alt+O"
    ),
    TOGGLE_GRID: createShortcut(
      "toggle-grid",
      "Показати або сховати сітку",
      "alt+G"
    ),
    LAYER_PREVIEW: createShortcut(
      "layer-preview",
      "Показувати тільки поточний шар",
      "alt+L"
    ),
    MERGE_ANIMATION: createShortcut(
      "import-animation",
      "Open merge animation popup",
      "ctrl+shift+M"
    ),
    CLOSE_POPUP: createShortcut("close-popup", "Close an opened popup", "ESC"),
    OFFSET_UP: createShortcut("move-up", "Move viewport up", "shift+up"),
    OFFSET_RIGHT: createShortcut(
      "move-right",
      "Move viewport right",
      "shift+right"
    ),
    OFFSET_DOWN: createShortcut(
      "move-down",
      "Move viewport down",
      "shift+down"
    ),
    OFFSET_LEFT: createShortcut("move-left", "Move viewport left", "shift+left")
  },

  STORAGE: {
    SAVE: createShortcut("save", "Зберегти малюнок", "ctrl+S"),
    OPEN: createShortcut("open", "(desktop) Open a .piskel file", "ctrl+O"),
    SAVE_AS: createShortcut("save-as", "(desktop) Save as new", "ctrl+shift+S")
  },

  COLOR: {
    SWAP: createShortcut("swap-colors", "Поміняти кольори місцями", "X"),
    RESET: createShortcut("reset-colors", "Кольори за замовчуванням", "D"),
    CREATE_PALETTE: createShortcut(
      "create-palette",
      "Open the palette creation popup",
      "alt+P"
    ),
    PREVIOUS_COLOR: createShortcut(
      "previous-color",
      "Select the previous color in the current palette",
      "<"
    ),
    NEXT_COLOR: createShortcut(
      "next-color",
      "Select the next color in the current palette",
      ">"
    ),
    SELECT_COLOR: createShortcut(
      "select-color",
      "Select a palette color in the current palette",
      "123456789".split(""),
      "1 to 9"
    )
  },

  CATEGORIES: ["TOOL", "SELECTION", "MISC", "STORAGE", "COLOR"]
};
