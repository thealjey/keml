import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../data.mts", () => ({
  clearTransitioning: vi.fn(),
  getTransitioning: vi.fn(),
  setTransitioning: vi.fn(),
}));

import {
  clearTransitioning,
  getTransitioning,
  setTransitioning,
} from "../data.mts";
import { addTransition, startTransition } from "./transition.mts";

const mockStartViewTransition = (
  implementation: (callback: () => void) => ViewTransition,
) => {
  const wrapped = (callback: () => void) => {
    const result = implementation(callback);
    return result;
  };

  if ("startViewTransition" in document) {
    vi.spyOn(document, "startViewTransition").mockImplementation(
      // @ts-ignore
      wrapped,
    );
  } else {
    Object.assign(document, { startViewTransition: wrapped });
  }
};

describe("transition", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getTransitioning).mockReturnValue(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (!("startViewTransition" in Document.prototype)) {
      // @ts-ignore
      delete (
        document as Document & {
          startViewTransition?: typeof document.startViewTransition;
        }
      ).startViewTransition;
    }
  });

  it("does not add a transition when View Transitions are unsupported", () => {
    const el = document.createElement("div");
    el.setAttribute("transition", "");

    expect(addTransition(vi.fn(), el, [])).toBe(false);
  });

  it("does not add a transition without the transition attribute", () => {
    const el = document.createElement("div");

    expect(addTransition(vi.fn(), el, [])).toBe(false);
  });

  it("adds a transition when supported and enabled", () => {
    mockStartViewTransition(
      () => ({ finished: Promise.resolve() }) as ViewTransition,
    );

    const el = document.createElement("div");
    el.setAttribute("transition", "");

    expect(addTransition(vi.fn(), el, [])).toBe(1);
  });

  it("does nothing when no transitions are queued", () => {
    mockStartViewTransition(callback => {
      callback();
      return { finished: Promise.resolve() } as ViewTransition;
    });

    startTransition();

    const start = vi.spyOn(document, "startViewTransition");
    startTransition();

    expect(start).not.toHaveBeenCalled();
  });

  it("does nothing while another transition is active", () => {
    const start = vi.fn();
    mockStartViewTransition(start as never);
    vi.mocked(getTransitioning).mockReturnValue(true);

    const el = document.createElement("div");
    el.setAttribute("transition", "");
    addTransition(vi.fn(), el, []);

    startTransition();

    expect(start).not.toHaveBeenCalled();
  });

  it("runs queued patches in insertion order", () => {
    const calls: number[] = [];
    mockStartViewTransition(callback => {
      callback();
      return { finished: Promise.resolve() } as ViewTransition;
    });

    const first = document.createElement("div");
    const second = document.createElement("span");
    first.setAttribute("transition", "");
    second.setAttribute("transition", "");

    addTransition(() => calls.push(1), first, []);
    addTransition(() => calls.push(2), second, []);

    startTransition();

    expect(setTransitioning).toHaveBeenCalledOnce();
    expect(calls).toEqual([1, 2]);
  });

  it("clears transitioning after the transition finishes", async () => {
    let finish!: () => void;
    const finished = new Promise<void>(resolve => {
      finish = resolve;
    });

    mockStartViewTransition(callback => {
      callback();
      return { finished } as ViewTransition;
    });

    const el = document.createElement("div");
    el.setAttribute("transition", "");
    addTransition(vi.fn(), el, []);

    startTransition();
    finish();

    await finished;
    await vi.waitFor(() => {
      expect(clearTransitioning).toHaveBeenCalledOnce();
    });
  });

  it("clears transitioning when the transition is rejected", async () => {
    mockStartViewTransition(callback => {
      callback();
      return {
        finished: Promise.reject(new Error("transition failed")),
      } as ViewTransition;
    });

    const el = document.createElement("div");
    el.setAttribute("transition", "");
    addTransition(vi.fn(), el, []);

    startTransition();

    await vi.waitFor(() => {
      expect(clearTransitioning).toHaveBeenCalledOnce();
    });
  });
});
