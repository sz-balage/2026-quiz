import { describe, expect, it } from "vitest";

import { blocks } from "@/lib/quiz";

describe("blocks", () => {
  it("are numbered in a row, without gaps", () => {
    expect(blocks.map((block) => block.number)).toEqual(
      blocks.map((_, i) => String(i + 1).padStart(2, "0")),
    );
    expect(blocks.slice(0, 3).map((block) => block.number)).toEqual(["01", "02", "03"]);
  });
});
