import { describe, expect, it } from "vitest";
import { parseHTML } from "./parseHTML.mts";

describe("parseHTML", () => {
  it("parses HTML elements", () => {
    const doc = parseHTML("<div>Hello</div>");

    expect(doc.body.firstElementChild?.tagName).toBe("DIV");
  });

  it("parses nested elements", () => {
    const doc = parseHTML("<div><span>Hello</span></div>");

    expect(doc.querySelector("div span")?.textContent).toBe("Hello");
  });

  it("parses malformed HTML", () => {
    const doc = parseHTML("<p>Hello");

    expect(doc.body.innerHTML).toBe("<p>Hello</p>");
  });
});
