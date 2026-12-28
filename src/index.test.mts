import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ bootstrap: vi.fn() }));

vi.mock("./runtime/bootstrap.mts", () => ({ bootstrap: mocks.bootstrap }));

const marker = Symbol.for("KEML");

describe("index", () => {
  afterEach(() => {
    Reflect.deleteProperty(window, marker);
    vi.restoreAllMocks();
    vi.resetModules();
  });

  it("registers bootstrap for DOMContentLoaded while the document is loading", async () => {
    Object.defineProperty(document, "readyState", {
      configurable: true,
      value: "loading",
    });
    const addEventListener = vi.spyOn(document, "addEventListener");

    await import("./index.mts");

    expect(window[marker]).toBe(true);
    expect(addEventListener).toHaveBeenCalledWith(
      "DOMContentLoaded",
      mocks.bootstrap,
      true,
    );
    expect(mocks.bootstrap).not.toHaveBeenCalled();
  });

  it("runs bootstrap immediately when the document is ready", async () => {
    Object.defineProperty(document, "readyState", {
      configurable: true,
      value: "complete",
    });

    await import("./index.mts");

    expect(window[marker]).toBe(true);
    expect(mocks.bootstrap).toHaveBeenCalledOnce();
  });

  it("does not bootstrap again when the marker already exists", async () => {
    window[marker] = true;

    await import("./index.mts");

    expect(mocks.bootstrap).not.toHaveBeenCalled();
  });
});
