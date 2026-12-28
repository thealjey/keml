import { describe, expect, it } from "vitest";
import { matchesName } from "./matchesName.mts";

describe("matchesName", () => {
  it("matches every name when the matcher is omitted", () => {
    expect(matchesName.call("title")).toBe(true);
  });

  it("requires an exact match for string matchers", () => {
    expect(matchesName.call("title", "title")).toBe(true);
    expect(matchesName.call("title", "Title")).toBe(false);
  });

  it("tests regular expression matchers against the name", () => {
    expect(matchesName.call("data-value", /^data-/)).toBe(true);
    expect(matchesName.call("title", /^data-/)).toBe(false);
  });

  it("matches when any array entry matches", () => {
    expect(matchesName.call("title", ["id", /^data-/, "title"])).toBe(true);
    expect(matchesName.call("title", ["id", /^data-/])).toBe(false);
  });

  it("recursively matches nested arrays", () => {
    expect(matchesName.call("data-value", ["id", [/^data-/]])).toBe(true);
    expect(matchesName.call("title", ["id", [/^data-/]])).toBe(false);
  });
});
