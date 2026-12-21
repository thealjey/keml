import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ bootstrap: vi.fn() }));

vi.mock("./runtime/bootstrap.mts", () => ({ bootstrap: mocks.bootstrap }));

const marker = Symbol.for("KEML");

describe("entry module", () => {
  let markerDescriptor: PropertyDescriptor | undefined;
  let readyStateDescriptor: PropertyDescriptor | undefined;
  let addEventListener: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();

    markerDescriptor = Object.getOwnPropertyDescriptor(window, marker);
    readyStateDescriptor = Object.getOwnPropertyDescriptor(
      document,
      "readyState",
    );

    Reflect.deleteProperty(window, marker);
    addEventListener = vi.spyOn(document, "addEventListener");
  });

  afterEach(() => {
    addEventListener.mockRestore();

    if (markerDescriptor) {
      Object.defineProperty(window, marker, markerDescriptor);
    } else {
      Reflect.deleteProperty(window, marker);
    }

    if (readyStateDescriptor) {
      Object.defineProperty(document, "readyState", readyStateDescriptor);
    }
  });

  it("waits for DOMContentLoaded when the document is loading", async () => {
    Object.defineProperty(document, "readyState", {
      configurable: true,
      value: "loading",
    });

    await import("./index.mts");

    expect(Reflect.get(window, marker)).toBe(true);
    expect(addEventListener).toHaveBeenCalledWith(
      "DOMContentLoaded",
      mocks.bootstrap,
      true,
    );
    expect(mocks.bootstrap).not.toHaveBeenCalled();
  });

  it("bootstraps immediately when the document is ready", async () => {
    Object.defineProperty(document, "readyState", {
      configurable: true,
      value: "interactive",
    });

    await import("./index.mts");

    expect(Reflect.get(window, marker)).toBe(true);
    expect(mocks.bootstrap).toHaveBeenCalledOnce();
    expect(addEventListener).not.toHaveBeenCalled();
  });

  it("does nothing when KEML has already been initialized", async () => {
    Reflect.set(window, marker, true);

    await import("./index.mts");

    expect(mocks.bootstrap).not.toHaveBeenCalled();
    expect(addEventListener).not.toHaveBeenCalled();
  });
});
