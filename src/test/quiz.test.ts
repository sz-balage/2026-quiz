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
    const slides = buildSlides(blocks.filter((block) => block.name === "Kapcsolat kör"));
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

describe("politicians block", () => {
  it("is the third block, after Celebföldrajz and before Kapcsolat kör", () => {
    expect(blocks.map((block) => block.name).slice(1, 4)).toEqual([
      "Celebföldrajz",
      "Politikusok mondatai",
      "Kapcsolat kör",
    ]);
  });

  it("shows the question, then the video, then the name in the answers pass", () => {
    const slides = buildSlides(blocks.filter((block) => block.name === "Politikusok mondatai"));
    const from = slides.findIndex((slide) => slide.kind === "answers");
    const pass = slides.slice(from + 1).map((slide) => {
      if (slide.kind === "video") return "video";
      if (slide.kind !== "question" || slide.question.kind !== "open") return "other";
      return `${slide.question.answer}:${slide.reveal ? "answer" : "question"}`;
    });
    expect(pass.slice(0, 3)).toEqual(["Pócs János:question", "video", "Pócs János:answer"]);
    expect(slides.slice(0, from).some((slide) => slide.kind === "video")).toBe(false);
  });

  it("shows Deutsch's post without a video", () => {
    const slides = buildSlides(blocks.filter((block) => block.name === "Politikusok mondatai"));
    const deutsch = slides.filter(
      (slide) =>
        slide.kind === "question" &&
        slide.question.kind === "open" &&
        slide.question.answer === "Deutsch Tamás",
    );
    expect(deutsch.map((slide) => slide.kind === "question" && slide.reveal)).toEqual([false, true]);
  });
});
