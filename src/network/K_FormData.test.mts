import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  MutationType: { SERIALIZE: 128 },
  traverseAttributes: vi.fn(),
}));

vi.mock("../data.mts", () => ({ MutationType: mocks.MutationType }));

vi.mock("../runtime/traverseAttributes.mts", () => ({
  traverseAttributes: mocks.traverseAttributes,
}));

import { K_FormData } from "./K_FormData.mts";

describe("K_FormData", () => {
  beforeEach(() => {
    mocks.traverseAttributes.mockClear();
  });

  it("constructs form data directly from a form element", () => {
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "username";
    input.value = "keml";
    form.append(input);

    const data = new K_FormData(form);

    expect(data.get("username")).toBe("keml");
    expect(mocks.traverseAttributes).toHaveBeenCalledOnce();
    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.MutationType.SERIALIZE,
      [form],
      { formData: data },
    );
  });

  it("collects form data from a non-form element's cloned contents", () => {
    const el = document.createElement("div");
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "username";
    input.value = "keml";
    form.append(input);
    el.append(form);

    const data = new K_FormData(el);

    expect(data.get("username")).toBe("keml");

    const forms = mocks.traverseAttributes.mock.calls[0]![1];
    expect(forms).toHaveLength(2);
    expect(forms[0]).not.toBe(form);
    expect(forms[0].parentElement).toBeNull();
    expect(forms[1].tagName).toBe("FORM");
    expect(forms[1].firstElementChild).not.toBe(el);
    expect(forms[1].firstElementChild?.tagName).toBe("DIV");
  });

  it("unwraps nested forms in the cloned contents", () => {
    const el = document.createElement("div");
    const outer = document.createElement("form");
    const inner = document.createElement("form");
    const input = document.createElement("input");

    input.name = "field";
    input.value = "value";
    inner.append(input);
    outer.append(inner);
    el.append(outer);

    const data = new K_FormData(el);

    expect(data.get("field")).toBe("value");

    const forms = mocks.traverseAttributes.mock.calls[0]![1];
    expect(forms).toHaveLength(3);
    expect(forms[0]).not.toBe(outer);
    expect(forms[1]).not.toBe(inner);
    expect(forms[0].parentElement).toBeNull();
    expect(forms[1].parentElement).toBeNull();
    expect(forms[2].tagName).toBe("FORM");
  });

  it("serializes the original form element", () => {
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "field";
    input.value = "native";
    form.append(input);

    const data = new K_FormData(form);

    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.MutationType.SERIALIZE,
      [form],
      { formData: data },
    );
  });

  it("serializes all cloned forms and the internal form", () => {
    const el = document.createElement("div");
    const first = document.createElement("form");
    const second = document.createElement("form");

    el.append(first, second);

    const data = new K_FormData(el);
    const forms = mocks.traverseAttributes.mock.calls[0]![1];

    expect(forms).toHaveLength(3);
    expect(forms[0]).not.toBe(first);
    expect(forms[1]).not.toBe(second);
    expect(forms[0].parentElement).toBeNull();
    expect(forms[1].parentElement).toBeNull();
    expect(forms[2].tagName).toBe("FORM");
    expect(forms[2].firstElementChild?.tagName).toBe("DIV");
    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.MutationType.SERIALIZE,
      forms,
      { formData: data },
    );
  });

  it("does not mutate the original element when collecting cloned contents", () => {
    const el = document.createElement("div");
    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "field";
    input.value = "value";
    form.append(input);
    el.append(form);

    new K_FormData(el);

    expect(el.querySelector("form")).toBe(form);
    expect(form.querySelector("input")).toBe(input);
  });
});
