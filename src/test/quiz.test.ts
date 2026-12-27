import { describe, expect, it } from "vitest";

import { blocks, buildSlides } from "@/lib/quiz";

describe("blocks", () => {
  it("are numbered in a row, without gaps", () => {
    expect(blocks.map((block) => block.number)).toEqual(
      blocks.map((_, i) => String(i + 1).padStart(2, "0")),
    );
    expect(blocks.slice(0, 3).map((block) => block.number)).toEqual(["01", "02", "03"]);
  });
});

describe("video slide", () => {
  it("comes right before its question, in the first pass only", () => {
    const slides = buildSlides(blocks);
    const at = slides.findIndex((slide) => slide.kind === "video");
    expect(at).toBeGreaterThan(0);
    expect(slides.filter((slide) => slide.kind === "video")).toHaveLength(1);
    const next = slides[at + 1];
    expect(next?.kind).toBe("question");
    if (next?.kind !== "question" || next.question.kind !== "open") throw new Error("not a question");
    expect(next.reveal).toBe(false);
    expect(next.question.answer).toBe("Sultans of Swing");
  });
});
