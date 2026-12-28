import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  navigateEvent: {} as Event,
  onNavigateElements: new Set<{ dispatchEvent: ReturnType<typeof vi.fn> }>(),
}));

vi.mock("../data.mts", () => ({
  navigateEvent: mocks.navigateEvent,
  onNavigateElements: mocks.onNavigateElements,
}));

import { fireNavigate } from "./fireNavigate.mts";

describe("fireNavigate", () => {
  beforeEach(() => {
    mocks.onNavigateElements.clear();
  });

  it("does nothing when no elements are registered", () => {
    expect(() => fireNavigate()).not.toThrow();
  });

  it("dispatches the navigate event on the registered element", () => {
    const element = { dispatchEvent: vi.fn() };
    mocks.onNavigateElements.add(element);

    fireNavigate();

    expect(element.dispatchEvent).toHaveBeenCalledExactlyOnceWith(
      mocks.navigateEvent,
    );
  });

  it("dispatches the navigate event on every registered element", () => {
    const elements = Array.from({ length: 3 }, () => ({
      dispatchEvent: vi.fn(),
    }));

    elements.forEach(element => {
      mocks.onNavigateElements.add(element);
    });

    fireNavigate();

    for (const element of elements) {
      expect(element.dispatchEvent).toHaveBeenCalledExactlyOnceWith(
        mocks.navigateEvent,
      );
    }
  });
});
