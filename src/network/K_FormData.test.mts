import { describe, expect, it } from "vitest";
import { K_FormData } from "./K_FormData.mts";

describe("K_FormData", () => {
  it("collects native form data and KEML values from a form", () => {
    const form = document.createElement("form");

    form.innerHTML = `
      <input name="input" value="native">
      <div name="custom" value="keml"></div>
    `;

    const data = new K_FormData(form);

    expect(data.get("input")).toBe("native");
    expect(data.get("custom")).toBe("keml");
  });

  it("collects native form data and KEML values from cloned contents", () => {
    const container = document.createElement("div");

    container.innerHTML = `
      <input name="input" value="native">
      <div name="custom" value="keml"></div>
    `;

    const data = new K_FormData(container);

    expect(data.get("input")).toBe("native");
    expect(data.get("custom")).toBe("keml");
  });

  it("collects controls from descendant forms", () => {
    const container = document.createElement("div");
    const form = document.createElement("form");

    form.innerHTML = `
      <input name="input" value="native">
      <div name="custom" value="keml"></div>
    `;

    container.append(form);

    const data = new K_FormData(container);

    expect(data.get("input")).toBe("native");
    expect(data.get("custom")).toBe("keml");
  });

  it("collects values from nested form wrappers", () => {
    const container = document.createElement("div");
    const outer = document.createElement("form");
    const inner = document.createElement("form");

    outer.setAttribute("name", "outer");
    outer.setAttribute("value", "outer-value");

    inner.setAttribute("name", "inner");
    inner.setAttribute("value", "inner-value");

    inner.innerHTML = `
      <input name="input" value="native">
    `;

    outer.append(inner);
    container.append(outer);

    const data = new K_FormData(container);

    expect(data.get("outer")).toBe("outer-value");
    expect(data.get("inner")).toBe("inner-value");
    expect(data.get("input")).toBe("native");
  });

  it("preserves multiple values with the same name", () => {
    const container = document.createElement("div");

    container.innerHTML = `
      <input name="item" value="native">
      <div name="item" value="first"></div>
      <div name="item" value="second"></div>
    `;

    const data = new K_FormData(container);

    expect(data.getAll("item")).toEqual(["native", "first", "second"]);
  });

  it("does not mutate the original contents", () => {
    const container = document.createElement("div");

    container.innerHTML = `
      <form>
        <input name="input" value="native">
        <div name="custom" value="keml"></div>
      </form>
    `;

    const original = container.innerHTML;

    new K_FormData(container);

    expect(container.innerHTML).toBe(original);
  });

  it("does not retain data from previous instances", () => {
    const first = document.createElement("div");
    first.innerHTML = `<input name="item" value="first">`;

    const second = document.createElement("div");
    second.innerHTML = `<input name="item" value="second">`;

    const firstData = new K_FormData(first);
    const secondData = new K_FormData(second);

    expect(firstData.get("item")).toBe("first");
    expect(secondData.get("item")).toBe("second");
  });
});
