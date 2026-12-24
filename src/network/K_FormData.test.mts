import { beforeEach, describe, expect, it, vi } from "vitest";
import { MutationType } from "../data.mts";
import { traverseAttributes } from "../runtime/traverseAttributes.mts";
import { K_FormData } from "./K_FormData.mts";

vi.mock("../runtime/traverseAttributes.mts", () => ({
  traverseAttributes: vi.fn(),
}));

const serialize = vi.mocked(traverseAttributes);

describe("K_FormData", () => {
  beforeEach(() => {
    serialize.mockClear();
  });

  it("collects data from a form", () => {
    const form = document.createElement("form");

    form.innerHTML = `
      <input name="text" value="hello">
      <input type="checkbox" name="checked" value="yes" checked>
      <input type="checkbox" name="unchecked" value="no">
      <input name="disabled" value="ignored" disabled>
    `;

    const data = new K_FormData(form);

    expect([...data.entries()]).toEqual([
      ["text", "hello"],
      ["checked", "yes"],
    ]);

    expect(serialize).toHaveBeenCalledTimes(2);
    expect(serialize).toHaveBeenNthCalledWith(
      1,
      MutationType.SERIALIZE,
      [form],
      { formData: data },
    );
    expect(serialize).toHaveBeenNthCalledWith(2, MutationType.SERIALIZE, [], {
      formData: data,
    });
  });

  it("collects data from a non-form element", () => {
    const el = document.createElement("div");

    el.innerHTML = `
      <input name="first" value="one">
      <input name="second" value="two">
    `;

    const data = new K_FormData(el);

    expect([...data.entries()]).toEqual([
      ["first", "one"],
      ["second", "two"],
    ]);

    expect(serialize).toHaveBeenCalledTimes(2);

    const form = serialize.mock.calls[0]![1][0]!;

    expect(form).toBeInstanceOf(HTMLFormElement);
    expect(form).not.toBe(el);
    expect(form.contains(el.firstElementChild)).toBe(false);

    expect(serialize).toHaveBeenNthCalledWith(
      1,
      MutationType.SERIALIZE,
      [form],
      { formData: data },
    );
    expect(serialize).toHaveBeenNthCalledWith(2, MutationType.SERIALIZE, [], {
      formData: data,
    });
  });

  it("collects data from descendant forms", () => {
    const el = document.createElement("div");

    el.innerHTML = `
      <input name="first" value="one">
      <form>
        <input name="second" value="two">
      </form>
      <input name="third" value="three">
      <form>
        <input name="fourth" value="four">
      </form>
    `;

    const data = new K_FormData(el);

    expect([...data.entries()]).toEqual([
      ["first", "one"],
      ["second", "two"],
      ["third", "three"],
      ["fourth", "four"],
    ]);

    expect(serialize).toHaveBeenCalledTimes(2);

    const forms = serialize.mock.calls[1]![1];

    expect(forms).toHaveLength(2);
    // @ts-ignore
    expect(forms.every(form => form instanceof HTMLFormElement)).toBe(true);
    // @ts-ignore
    expect(forms.every(form => !form.isConnected)).toBe(true);

    expect(serialize.mock.calls[0]![1]).toHaveLength(1);
    expect(serialize.mock.calls[0]![2]).toEqual({ formData: data });
    expect(serialize.mock.calls[1]![2]).toEqual({ formData: data });
  });

  it("collects data from nested forms", () => {
    const el = document.createElement("div");
    const outer = document.createElement("form");
    const inner = document.createElement("form");

    outer.append(
      Object.assign(document.createElement("input"), {
        name: "first",
        value: "one",
      }),
      inner,
    );

    inner.append(
      Object.assign(document.createElement("input"), {
        name: "second",
        value: "two",
      }),
    );

    el.append(outer);

    const data = new K_FormData(el);

    expect([...data.entries()]).toEqual([
      ["first", "one"],
      ["second", "two"],
    ]);

    const forms = serialize.mock.calls[1]![1];

    expect(forms).toHaveLength(2);
    expect(forms[0]).not.toBe(forms[1]);
    expect(forms[0]!.isConnected).toBe(false);
    expect(forms[1]!.isConnected).toBe(false);
    expect(forms[0]!.contains(forms[1]!)).toBe(false);
  });

  it("preserves descendant form attributes for serialization", () => {
    const el = document.createElement("div");

    el.innerHTML = `
      <form name="first" value="one">
        <input name="message" value="hello">
      </form>
      <form name="second" value="two">
        <input name="message" value="world">
      </form>
    `;

    const data = new K_FormData(el);
    const forms = serialize.mock.calls[1]![1];

    expect(
      // @ts-ignore
      forms.map(form => [
        form.getAttribute("name"),
        form.getAttribute("value"),
      ]),
    ).toEqual([
      ["first", "one"],
      ["second", "two"],
    ]);

    expect(data.getAll("message")).toEqual(["hello", "world"]);
  });

  it("preserves duplicate field names", () => {
    const el = document.createElement("div");

    el.innerHTML = `
      <input name="message" value="first">
      <form>
        <input name="message" value="second">
      </form>
      <input name="message" value="third">
    `;

    const data = new K_FormData(el);

    expect(data.getAll("message")).toEqual(["first", "second", "third"]);
  });

  it("does not modify the original element", () => {
    const el = document.createElement("div");

    el.innerHTML = `
      <form>
        <input name="message" value="hello">
      </form>
    `;

    const original = el.innerHTML;

    new K_FormData(el);

    expect(el.innerHTML).toBe(original);
  });

  it("does not retain data between instances", () => {
    const first = document.createElement("div");
    first.innerHTML = `<input name="first" value="one">`;

    const second = document.createElement("div");
    second.innerHTML = `<input name="second" value="two">`;

    expect([...new K_FormData(first).entries()]).toEqual([["first", "one"]]);

    expect([...new K_FormData(second).entries()]).toEqual([["second", "two"]]);
  });
});
