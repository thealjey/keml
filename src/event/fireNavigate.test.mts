import { describe, expect, it, vi } from "vitest";
import { navigateEvent, onNavigateElements } from "../data.mts";
import { fireNavigate } from "./fireNavigate.mts";

describe("fireNavigate", () => {
  it("dispatches the navigate event to every registered element", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const firstListener = vi.fn();
    const secondListener = vi.fn();

    first.addEventListener("navigate", firstListener);
    second.addEventListener("navigate", secondListener);
    onNavigateElements.add(first);
    onNavigateElements.add(second);

    fireNavigate();

    expect(firstListener).toHaveBeenCalledExactlyOnceWith(navigateEvent);
    expect(secondListener).toHaveBeenCalledExactlyOnceWith(navigateEvent);

    onNavigateElements.delete(first);
    onNavigateElements.delete(second);
  });

  it("does nothing when there are no registered elements", () => {
    expect(() => fireNavigate()).not.toThrow();
  });
});
