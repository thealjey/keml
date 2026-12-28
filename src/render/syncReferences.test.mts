import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  linkElements: [] as Element[],
  refElements: [] as Element[],
  attribute: vi.fn(),
  hasToken: vi.fn(),
  readLiveValue: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  linkElements: mocks.linkElements,
  refElements: mocks.refElements,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/hasToken.mts", () => ({ hasToken: mocks.hasToken }));

vi.mock("../util/readLiveValue.mts", () => ({
  readLiveValue: mocks.readLiveValue,
}));

import { syncReferences } from "./syncReferences.mts";

describe("syncReferences", () => {
  const createElement = (attributes: Record<string, string> = {}) => {
    const el = document.createElement("div");

    for (const [name, value] of Object.entries(attributes)) {
      el.setAttribute(name, value);
    }

    return el;
  };

  beforeEach(() => {
    mocks.linkElements.length = 0;
    mocks.refElements.length = 0;

    mocks.attribute.mockReset();
    mocks.hasToken.mockReset();
    mocks.readLiveValue.mockReset();

    mocks.hasToken.mockImplementation((actions: string, token: string) =>
      actions.split(/\s+/).includes(token),
    );
  });

  it("does nothing when there are no link elements", () => {
    mocks.refElements.push(createElement({ "ref:title": "title" }));

    syncReferences();

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.hasToken).not.toHaveBeenCalled();
    expect(mocks.readLiveValue).not.toHaveBeenCalled();
  });

  it("ignores attributes without the link prefix", () => {
    mocks.linkElements.push(
      createElement({ title: "title", "data-title": "title" }),
    );

    mocks.refElements.push(createElement({ "ref:title": "title" }));

    syncReferences();

    expect(mocks.hasToken).not.toHaveBeenCalled();
    expect(mocks.readLiveValue).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("copies the live referenced value to the linked attribute", () => {
    const link = createElement({ "link:title": "title" });
    const ref = createElement({ "ref:title": "title" });
    const liveValue = "Current title";

    mocks.linkElements.push(link);
    mocks.refElements.push(ref);
    mocks.readLiveValue.mockReturnValue(liveValue);

    syncReferences();

    expect(mocks.hasToken).toHaveBeenCalledWith("title", "title");
    expect(mocks.readLiveValue).toHaveBeenCalledWith(ref, "title");
    expect(mocks.attribute).toHaveBeenCalledWith(link, "title", liveValue);
  });

  it("does not copy a value when the reference does not contain the action token", () => {
    const link = createElement({ "link:title": "title" });
    const ref = createElement({ "ref:title": "description" });

    mocks.linkElements.push(link);
    mocks.refElements.push(ref);

    syncReferences();

    expect(mocks.hasToken).toHaveBeenCalledWith("description", "title");
    expect(mocks.readLiveValue).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("ignores reference attributes without the ref prefix", () => {
    const link = createElement({ "link:title": "title" });
    const ref = createElement({ title: "title", "data-title": "title" });

    mocks.linkElements.push(link);
    mocks.refElements.push(ref);

    syncReferences();

    expect(mocks.hasToken).not.toHaveBeenCalled();
    expect(mocks.readLiveValue).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("checks every reference element", () => {
    const link = createElement({ "link:title": "title" });
    const firstRef = createElement({ "ref:title": "description" });
    const secondRef = createElement({ "ref:title": "title" });
    const liveValue = "Second reference";

    mocks.linkElements.push(link);
    mocks.refElements.push(firstRef, secondRef);
    mocks.readLiveValue.mockReturnValue(liveValue);

    syncReferences();

    expect(mocks.hasToken).toHaveBeenCalledTimes(2);
    expect(mocks.readLiveValue).toHaveBeenCalledTimes(1);
    expect(mocks.readLiveValue).toHaveBeenCalledWith(secondRef, "title");
    expect(mocks.attribute).toHaveBeenCalledTimes(1);
    expect(mocks.attribute).toHaveBeenCalledWith(link, "title", liveValue);
  });

  it("checks every ref attribute on each reference element", () => {
    const link = createElement({ "link:title": "title" });
    const ref = createElement({
      "ref:title": "title",
      "ref:description": "title",
    });

    mocks.linkElements.push(link);
    mocks.refElements.push(ref);
    mocks.readLiveValue
      .mockReturnValueOnce("First value")
      .mockReturnValueOnce("Second value");

    syncReferences();

    expect(mocks.readLiveValue).toHaveBeenNthCalledWith(1, ref, "title");
    expect(mocks.readLiveValue).toHaveBeenNthCalledWith(2, ref, "description");
    expect(mocks.attribute).toHaveBeenNthCalledWith(
      1,
      link,
      "title",
      "First value",
    );
    expect(mocks.attribute).toHaveBeenNthCalledWith(
      2,
      link,
      "title",
      "Second value",
    );
  });

  it("processes multiple link attributes independently", () => {
    const link = createElement({
      "link:title": "title",
      "link:class": "class",
    });
    const ref = createElement({ "ref:title": "title", "ref:class": "class" });

    mocks.linkElements.push(link);
    mocks.refElements.push(ref);
    mocks.readLiveValue
      .mockReturnValueOnce("Updated title")
      .mockReturnValueOnce("Updated class");

    syncReferences();

    expect(mocks.attribute).toHaveBeenNthCalledWith(
      1,
      link,
      "title",
      "Updated title",
    );
    expect(mocks.attribute).toHaveBeenNthCalledWith(
      2,
      link,
      "class",
      "Updated class",
    );
  });

  it("processes multiple link elements independently", () => {
    const firstLink = createElement({ "link:title": "title" });
    const secondLink = createElement({ "link:title": "title" });
    const ref = createElement({ "ref:title": "title" });

    mocks.linkElements.push(firstLink, secondLink);
    mocks.refElements.push(ref);
    mocks.readLiveValue
      .mockReturnValueOnce("First value")
      .mockReturnValueOnce("Second value");

    syncReferences();

    expect(mocks.attribute).toHaveBeenNthCalledWith(
      1,
      firstLink,
      "title",
      "First value",
    );
    expect(mocks.attribute).toHaveBeenNthCalledWith(
      2,
      secondLink,
      "title",
      "Second value",
    );
  });
});
