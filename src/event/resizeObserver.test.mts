import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ markRefDirty: vi.fn() }));

vi.mock("../data.mts", () => ({ markRefDirty: mocks.markRefDirty }));

import { onResize } from "./resizeObserver.mts";

describe("onResize", () => {
  beforeEach(() => {
    mocks.markRefDirty.mockClear();
  });

  it("records entries with nonzero width", () => {
    const target = { sizeEntry: undefined };
    const entry = { target, contentRect: { width: 100, height: 0 } } as any;

    onResize([entry]);

    expect(target.sizeEntry).toBe(entry);
    expect(mocks.markRefDirty).toHaveBeenCalledOnce();
  });

  it("records entries with nonzero height", () => {
    const target = { sizeEntry: undefined };
    const entry = { target, contentRect: { width: 0, height: 100 } } as any;

    onResize([entry]);

    expect(target.sizeEntry).toBe(entry);
    expect(mocks.markRefDirty).toHaveBeenCalledOnce();
  });

  it("records zero-dimension entries when the target has an offset parent", () => {
    const target = { offsetParent: {}, sizeEntry: undefined };
    const entry = { target, contentRect: { width: 0, height: 0 } } as any;

    onResize([entry]);

    expect(target.sizeEntry).toBe(entry);
    expect(mocks.markRefDirty).toHaveBeenCalledOnce();
  });

  it("ignores zero-dimension entries when the target has no offset parent", () => {
    const target = { offsetParent: null, sizeEntry: undefined };
    const entry = { target, contentRect: { width: 0, height: 0 } } as any;

    onResize([entry]);

    expect(target.sizeEntry).toBeUndefined();
    expect(mocks.markRefDirty).not.toHaveBeenCalled();
  });

  it("ignores zero-dimension entries when the target has no offsetParent property", () => {
    const target = { sizeEntry: undefined };
    const entry = { target, contentRect: { width: 0, height: 0 } } as any;

    onResize([entry]);

    expect(target.sizeEntry).toBeUndefined();
    expect(mocks.markRefDirty).not.toHaveBeenCalled();
  });

  it("marks references dirty only once when multiple entries are accepted", () => {
    const firstTarget = { sizeEntry: undefined };
    const secondTarget = { sizeEntry: undefined };
    const entries = [
      { target: firstTarget, contentRect: { width: 100, height: 0 } },
      { target: secondTarget, contentRect: { width: 0, height: 100 } },
    ] as any;

    onResize(entries);

    expect(firstTarget.sizeEntry).toBe(entries[0]);
    expect(secondTarget.sizeEntry).toBe(entries[1]);
    expect(mocks.markRefDirty).toHaveBeenCalledOnce();
  });

  it("marks references dirty when at least one entry is accepted", () => {
    const ignoredTarget = { offsetParent: null, sizeEntry: undefined };
    const acceptedTarget = { sizeEntry: undefined };
    const entries = [
      { target: ignoredTarget, contentRect: { width: 0, height: 0 } },
      { target: acceptedTarget, contentRect: { width: 10, height: 0 } },
    ] as any;

    onResize(entries);

    expect(ignoredTarget.sizeEntry).toBeUndefined();
    expect(acceptedTarget.sizeEntry).toBe(entries[1]);
    expect(mocks.markRefDirty).toHaveBeenCalledOnce();
  });

  it("does not mark references dirty for an empty entries array", () => {
    onResize([]);

    expect(mocks.markRefDirty).not.toHaveBeenCalled();
  });
});
