import { lessons } from "@/edu/catalog";
import { passes } from "@/edu/checks";
import type { Drawing } from "@/edu/drawing";
import { advance, isDone, startProgress } from "@/edu/progress";
import type { Lesson } from "@/edu/types";
import { describe, expect, it } from "vitest";

const COLORS: Record<string, number> = {
  ".": 0,
  r: 0xff0000ff,
  g: 0xff00ff00,
  b: 0xffff0000,
  k: 0xff000000,
  y: 0xff00ffff
};

/** A frame from rows of letters: "." is transparent, a letter is a color. */
function frame(rows: readonly string[]): Uint32Array {
  return Uint32Array.from(rows.join("").split(""), (letter) => {
    const color = COLORS[letter];
    if (color === undefined) {
      throw new Error("Unknown color letter: " + letter);
    }
    return color;
  });
}

const EMPTY_16 = frame(Array.from({ length: 16 }, () => ".".repeat(16)));

function drawing(
  layers: ReadonlyArray<ReadonlyArray<readonly string[]>>,
  options: Partial<Drawing>
): Drawing {
  const first = layers[0]?.[0] ?? [];
  return {
    width: first[0]?.length ?? 0,
    height: first.length,
    fps: 12,
    onionSkin: false,
    layers: layers.map((layer) => layer.map(frame)),
    downloads: [],
    ...options
  };
}

/** A 4x4 frame with one dot of color `c` at row `y`, column `x`. */
function dot(x: number, y: number, c: string): readonly string[] {
  return Array.from({ length: 4 }, (_, row) =>
    Array.from({ length: 4 }, (_, column) =>
      row === y && column === x ? c : "."
    ).join("")
  );
}

function lesson(id: string): Lesson {
  const found = lessons.find((item) => item.id === id);
  if (found === undefined) {
    throw new Error("No lesson " + id);
  }
  return found;
}

const solves = (id: string, solution: Drawing): boolean =>
  isDone(advance(startProgress(lesson(id)), solution).progress);

describe("Pixel lessons", function () {
  it("have unique lesson and step ids", function () {
    expect(new Set(lessons.map((item) => item.id)).size).toBe(lessons.length);
    for (const item of lessons) {
      expect(new Set(item.steps.map((step) => step.id)).size).toBe(
        item.steps.length
      );
    }
  });

  it("are not solved by the empty start drawing", function () {
    const start: Drawing = {
      width: 32,
      height: 32,
      fps: 12,
      onionSkin: false,
      layers: [[new Uint32Array(32 * 32)]],
      downloads: []
    };
    for (const item of lessons) {
      expect(
        isDone(advance(startProgress(item), start).progress),
        item.id
      ).toBe(false);
    }
  });

  it("lesson 1: a 16x16 picture in two colors", function () {
    const heart = [
      "................",
      "..kkk.....kkk...",
      ".krrrk...krrrk..",
      ".krrrrk.krrrrk..",
      ".krrrrrkrrrrrk..",
      "..krrrrrrrrrk...",
      "...krrrrrrrk....",
      "....krrrrrk.....",
      ".....krrrk......",
      "......krk.......",
      ".......k........",
      "................",
      "................",
      "................",
      "................",
      "................"
    ];
    expect(solves("lesson1", drawing([[heart]], {}))).toBe(true);
    expect(
      passes(
        { kind: "colorCount", min: 2, max: 100 },
        { ...drawing([[heart]], {}), layers: [[EMPTY_16]] }
      )
    ).toBe(false);
  });

  it("lesson 2: three frames, each different", function () {
    expect(
      solves(
        "lesson2",
        drawing([[dot(0, 0, "r"), dot(1, 0, "r"), dot(2, 0, "r")]], {})
      )
    ).toBe(true);
    expect(
      solves(
        "lesson2",
        drawing([[dot(0, 0, "r"), dot(1, 0, "r"), dot(1, 0, "r")]], {})
      )
    ).toBe(false);
  });

  it("lesson 3: onion skin and a falling ball", function () {
    const fall = [
      [dot(1, 0, "r"), dot(1, 1, "r"), dot(1, 2, "r"), dot(1, 3, "r")]
    ];
    expect(solves("lesson3", drawing(fall, { onionSkin: true }))).toBe(true);
    expect(solves("lesson3", drawing(fall, { onionSkin: false }))).toBe(false);
    const up = [
      [dot(1, 3, "r"), dot(1, 2, "r"), dot(1, 1, "r"), dot(1, 0, "r")]
    ];
    expect(solves("lesson3", drawing(up, { onionSkin: true }))).toBe(false);
  });

  it("lesson 4: slow, then smooth frame rate", function () {
    const grow = [
      [dot(0, 3, "g"), dot(1, 3, "g"), dot(2, 3, "g"), dot(3, 3, "g")]
    ];
    const card = startProgress(lesson("lesson4"));
    const slow = advance(card, drawing(grow, { fps: 2 }));
    expect(slow.progress.index).toBe(2);
    expect(
      isDone(advance(slow.progress, drawing(grow, { fps: 10 })).progress)
    ).toBe(true);
    expect(solves("lesson4", drawing(grow, { fps: 10 }))).toBe(false);
  });

  it("lesson 5: a still background and a moving hero", function () {
    const ground = ["....", "....", "....", "gggg"];
    const hero = [
      [ground, ground, ground],
      [dot(0, 1, "r"), dot(1, 1, "r"), dot(2, 1, "r")]
    ];
    expect(solves("lesson5", drawing(hero, {}))).toBe(true);
    const shaking = [
      [ground, ["....", "....", "gggg", "...."], ground],
      [dot(0, 1, "r"), dot(1, 1, "r"), dot(2, 1, "r")]
    ];
    expect(solves("lesson5", drawing(shaking, {}))).toBe(false);
  });

  it("lesson 6: a loop with no jump", function () {
    const there = [
      [dot(0, 0, "y"), dot(1, 0, "y"), dot(2, 0, "y"), dot(1, 0, "y")]
    ];
    expect(solves("lesson6", drawing(there, {}))).toBe(true);
    const jump = [
      [dot(0, 0, "y"), dot(1, 1, "y"), dot(2, 2, "y"), dot(3, 3, "y")]
    ];
    expect(passes({ kind: "smoothLoop", frames: 4 }, drawing(jump, {}))).toBe(
      true
    );
    const still = [
      [dot(0, 0, "y"), dot(1, 0, "y"), dot(2, 0, "y"), dot(0, 0, "y")]
    ];
    expect(passes({ kind: "smoothLoop", frames: 4 }, drawing(still, {}))).toBe(
      false
    );
  });

  it("lesson 7: a symmetric hero in up to four colors", function () {
    const hero = [
      "..kkkk..",
      ".kyyyyk.",
      ".kyryryk".slice(0, 8),
      ".kyyyyk.",
      "..kbbk..",
      ".kbbbbk.",
      ".kbbbbk.",
      "..k..k.."
    ];
    const fixed = hero.map((row, index) => (index === 2 ? ".kryyrk." : row));
    expect(solves("lesson7", drawing([[fixed]], {}))).toBe(true);
    expect(passes({ kind: "mirrored" }, drawing([[hero]], {}))).toBe(false);
    const rainbow = fixed.map((row, index) => (index === 7 ? "..g..g.." : row));
    expect(
      passes({ kind: "colorCount", min: 2, max: 4 }, drawing([[rainbow]], {}))
    ).toBe(false);
  });

  it("lesson 8: downloads of a GIF and a PNG", function () {
    const anim = [[dot(0, 0, "r"), dot(1, 0, "r")]];
    expect(
      solves("lesson8", drawing(anim, { downloads: ["cat.gif", "cat.png"] }))
    ).toBe(true);
    expect(solves("lesson8", drawing(anim, { downloads: ["cat.gif"] }))).toBe(
      false
    );
  });
});
