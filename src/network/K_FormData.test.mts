import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../runtime/traverseAttributes.mts", () => ({
  traverseAttributes: vi.fn(),
}));

import { MutationType } from "../data.mts";
import { traverseAttributes } from "../runtime/traverseAttributes.mts";
import { K_FormData } from "./K_FormData.mts";

describe("K_FormData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("constructs FormData directly from an HTML form", () => {
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "field";
    input.value = "value";
    form.append(input);

    const data = new K_FormData(form);

    expect(data.get("field")).toBe("value");
  });

  it("constructs FormData from a cloned non-form element", () => {
    const el = document.createElement("div");
    const input = document.createElement("input");
    input.name = "field";
    input.value = "value";
    el.append(input);

    const data = new K_FormData(el);

    expect(data.get("field")).toBe("value");
    expect(el.firstChild).toBe(input);
    expect(input.parentElement).toBe(el);
  });

  it("replaces the internal form contents between constructions", () => {
    const first = document.createElement("div");
    const firstInput = document.createElement("input");
    firstInput.name = "first";
    firstInput.value = "one";
    first.append(firstInput);

    const second = document.createElement("div");
    const secondInput = document.createElement("input");
    secondInput.name = "second";
    secondInput.value = "two";
    second.append(secondInput);

    const firstData = new K_FormData(first);
    const secondData = new K_FormData(second);

    expect(firstData.get("first")).toBe("one");
    expect(secondData.get("second")).toBe("two");
    expect(secondData.has("first")).toBe(false);
  });

  it("traverses the original element with the serialization mutation and FormData context", () => {
    const el = document.createElement("div");
    const data = new K_FormData(el);

    expect(traverseAttributes).toHaveBeenCalledWith(
      MutationType.SERIALIZE,
      [el],
      { formData: data },
    );
  });
});
