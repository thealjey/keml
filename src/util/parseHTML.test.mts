import { describe, expect, it } from "vitest";
import { parseHTML } from "./parseHTML.mts";

describe("parseHTML", () => {
  it("parses HTML into a separate document", () => {
    const doc = parseHTML("<main><h1>Hello</h1></main>");

    expect(doc === document).toBe(false);
    expect(doc.querySelector("h1")?.textContent).toBe("Hello");
  });

  it("parses attributes and nested elements", () => {
    const doc = parseHTML(
      '<div id="content"><span class="item">Text</span></div>',
    );

    expect(doc.querySelector("#content")?.tagName).toBe("DIV");
    expect(doc.querySelector(".item")?.textContent).toBe("Text");
  });

  it("returns an empty document for an empty string", () => {
    const doc = parseHTML("");

    expect(doc.body.childNodes.length).toBe(0);
  });

  it("does not insert parsed content into the current document", () => {
    const doc = parseHTML("<p>Detached</p>");

    expect(document.querySelector("p")).toBeNull();
    expect(doc.querySelector("p")?.textContent).toBe("Detached");
  });
});
