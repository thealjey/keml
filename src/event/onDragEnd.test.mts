import { beforeEach, describe, expect, it } from "vitest";
import { onDragEnd } from "./onDragEnd.mts";

describe("onDragEnd", () => {
  let target: Element;

  beforeEach(() => {
    target = document.createElement("div");
    target.isDragging = true;
  });

  it("clears the dragging state", () => {
    onDragEnd({ target, dataTransfer: {} } as any);

    expect(target.isDragging).toBe(false);
  });

  it("does nothing when dataTransfer is missing", () => {
    onDragEnd({ target, dataTransfer: null } as any);

    expect(target.isDragging).toBe(true);
  });

  it("does nothing when the target is not an Element", () => {
    onDragEnd({ target: {}, dataTransfer: {} } as any);

    expect(target.isDragging).toBe(true);
  });
});
