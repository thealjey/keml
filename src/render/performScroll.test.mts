import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mocks } = vi.hoisted(() => ({
  mocks: {
    attribute: vi.fn(),
    writeScrollAxis: vi.fn(),
    attributes: new Map<Element, Map<string, string>>(),
  },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("./writeScrollAxis.mts", () => ({
  writeScrollAxis: mocks.writeScrollAxis,
}));

import { performScroll } from "./performScroll.mts";

const createElement = (attributes: Record<string, string> = {}) => {
  const el = document.createElement("div");
  mocks.attributes.set(el, new Map(Object.entries(attributes)));

  el.scroll = vi.fn();
  el.scrollBy = vi.fn();

  return el;
};

describe("performScroll", () => {
  beforeEach(() => {
    mocks.attribute.mockReset();
    mocks.writeScrollAxis.mockReset();
    mocks.attributes.clear();

    mocks.attribute.mockImplementation((el: Element, name: string) => {
      const value = mocks.attributes.get(el)?.get(name);
      return value === undefined ? null : { name, value };
    });

    mocks.writeScrollAxis.mockImplementation(
      (el: Element, options: ScrollToOptions, axis: "top" | "left") => {
        const value = mocks.attributes.get(el)?.get(axis);

        value !== undefined && (options[axis] = +value);
      },
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("scrolls using both configured axes", () => {
    const el = createElement({ top: "120", left: "45" });

    performScroll(el);

    expect(mocks.writeScrollAxis).toHaveBeenNthCalledWith(
      1,
      el,
      expect.objectContaining({ behavior: "auto" }),
      "top",
    );
    expect(mocks.writeScrollAxis).toHaveBeenNthCalledWith(
      2,
      el,
      expect.objectContaining({ behavior: "auto" }),
      "left",
    );
    expect(el.scroll).toHaveBeenCalledOnce();
    expect(el.scroll).toHaveBeenCalledWith({
      behavior: "auto",
      top: 120,
      left: 45,
    });
    expect(el.scrollBy).not.toHaveBeenCalled();
  });

  it("scrolls when only the top axis is configured", () => {
    const el = createElement({ top: "80" });

    performScroll(el);

    expect(el.scroll).toHaveBeenCalledWith({ behavior: "auto", top: 80 });
    expect(el.scrollBy).not.toHaveBeenCalled();
  });

  it("scrolls when only the left axis is configured", () => {
    const el = createElement({ left: "30" });

    performScroll(el);

    expect(el.scroll).toHaveBeenCalledWith({ behavior: "auto", left: 30 });
    expect(el.scrollBy).not.toHaveBeenCalled();
  });

  it("does not scroll when neither axis is configured", () => {
    const el = createElement({ behavior: "smooth" });

    performScroll(el);

    expect(mocks.writeScrollAxis).toHaveBeenCalledTimes(2);
    expect(el.scroll).not.toHaveBeenCalled();
    expect(el.scrollBy).not.toHaveBeenCalled();
  });

  it.each(["auto", "instant", "smooth"])(
    "uses the supported %s behavior",
    behavior => {
      const el = createElement({ behavior, top: "10" });

      performScroll(el);

      expect(el.scroll).toHaveBeenCalledWith({ behavior, top: 10 });
    },
  );

  it.each(["", "invalid", "always", "AUTO"])(
    "defaults to auto for unsupported behavior %j",
    behavior => {
      const el = createElement({ behavior, top: "10" });

      performScroll(el);

      expect(el.scroll).toHaveBeenCalledWith({ behavior: "auto", top: 10 });
    },
  );

  it("uses scrollBy when the relative attribute exists", () => {
    const el = createElement({ top: "20", left: "15", relative: "" });

    performScroll(el);

    expect(el.scrollBy).toHaveBeenCalledOnce();
    expect(el.scrollBy).toHaveBeenCalledWith({
      behavior: "auto",
      top: 20,
      left: 15,
    });
    expect(el.scroll).not.toHaveBeenCalled();
  });

  it("uses scroll when the relative attribute is absent", () => {
    const el = createElement({ top: "20" });

    performScroll(el);

    expect(el.scroll).toHaveBeenCalledOnce();
    expect(el.scrollBy).not.toHaveBeenCalled();
  });
});
