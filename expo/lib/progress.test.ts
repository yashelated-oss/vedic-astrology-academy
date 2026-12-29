import { expect, test } from "bun:test";

import { chapters, drill, lessons, seeded, type Step } from "./content/course";
import { advance, empty, finishLesson, finishRevision, houseFill, isOpen, startSession, streak } from "./progress";

const day = (n: number) => new Date(2026, 11, n, 12);

test("a streak counts days in a row and survives until today is over", () => {
  const days = { "2026-12-26": 10, "2026-12-27": 10, "2026-12-28": 10 };
  expect(streak(days, day(29))).toBe(3);
  expect(streak({ ...days, "2026-12-29": 10 }, day(29))).toBe(4);
  expect(streak(days, day(30))).toBe(0);
});

test("a missed question returns at the end of the lesson", () => {
  let s = startSession([{}, {}, {}] as Step[]);
  s = advance(s, false);
  expect(s.queue).toEqual([0, 1, 2, 0]);
  expect(s.missed).toEqual([0]);
});

test("lessons open one after another and light the houses", () => {
  expect(isOpen(empty, "1a")).toBe(true);
  expect(isOpen(empty, "1b")).toBe(false);
  let p = finishLesson(empty, "1a", [2], day(29));
  expect(isOpen(p, "1b")).toBe(true);
  expect(p.mistakes).toEqual(["1a#2"]);
  p = finishLesson(p, "1b", [], day(29));
  expect(p.days["2026-12-29"]).toBe(25);
});

test("revising clears only what was answered right", () => {
  const p = finishRevision({ ...empty, mistakes: ["1a#1", "1a#3"] }, ["1a#1"], day(29));
  expect(p.mistakes).toEqual(["1a#3"]);
});

test("every question has distinct options, so only one is right", () => {
  const all = [...lessons.flatMap((l) => l.steps), ...(["grahas", "rashis", "houses", "stars"] as const).flatMap((t) => drill(t, seeded(t)))];
  for (const s of all) {
    const list = s.t === "choice" || s.t === "pics" ? s.options : s.t === "order" ? s.items : s.t === "match" ? s.pairs.flat() : [];
    expect(new Set(list).size).toBe(list.length);
    if (s.t === "choice" || s.t === "pics") expect(list.length).toBe(4);
  }
  expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
});

test("a house lights only when every lesson of its chapter is done", () => {
  const first = chapters[0].lessons;
  expect(first.length).toBeGreaterThan(2);
  let p = empty;
  for (const l of first.slice(0, -1)) p = finishLesson(p, l.id, [], day(29));
  expect(houseFill(p)[0]).toBeLessThan(1);
  p = finishLesson(p, first[first.length - 1].id, [], day(29));
  expect(houseFill(p)[0]).toBe(1);
  expect(chapters.length).toBe(12);
});
