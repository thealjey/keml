import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../data.mts", () => ({ ifColonElements: new Set<Element>() }));

import { ifColonElements } from "../data.mts";
import { resolveStateActions } from "./resolveStateActions.mts";

describe("resolveStateActions", () => {
  beforeEach(() => {
    ifColonElements.clear();
  });

  it("collects all matching state actions in order", () => {
    const el = document.createElement("input");
    el.type = "checkbox";
    el.checked = true;

    vi.spyOn(el, "checkValidity").mockReturnValue(false);

    Object.assign(el, {
      isIntersecting: true,
      resolverQueue: { isLoading: true, isFailure: true, isTimeout: true },
    });

    for (const name of [
      "if:invalid",
      "if:value",
      "if:intersects",
      "if:loading",
      "if:failure",
      "if:timeout",
    ]) {
      el.setAttribute(name, name);
    }

    ifColonElements.add(el);

    expect(resolveStateActions()).toBe(
      "if:invalid if:value if:intersects if:loading if:failure if:timeout",
    );
  });

  it("ignores conditions that are not satisfied", () => {
    const el = document.createElement("input");
    el.type = "checkbox";
    el.checked = false;

    vi.spyOn(el, "checkValidity").mockReturnValue(true);

    Object.assign(el, {
      isIntersecting: false,
      resolverQueue: { isLoading: false, isFailure: false, isTimeout: false },
    });

    ifColonElements.add(el);

    expect(resolveStateActions()).toBe("");
  });

  it("ignores elements without optional state properties", () => {
    ifColonElements.add(document.createElement("div"));

    expect(resolveStateActions()).toBe("");
  });

  it("ignores satisfied conditions without corresponding attributes", () => {
    const el = document.createElement("input");
    el.type = "checkbox";
    el.checked = true;

    vi.spyOn(el, "checkValidity").mockReturnValue(false);

    Object.assign(el, {
      isIntersecting: true,
      resolverQueue: { isLoading: true, isFailure: true, isTimeout: true },
    });

    ifColonElements.add(el);

    expect(resolveStateActions()).toBe("");
  });
});
