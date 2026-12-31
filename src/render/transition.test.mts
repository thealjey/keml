import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  clearTransitioning: vi.fn(),
  getTransitioning: vi.fn(),
  setTransitioning: vi.fn(),
  attribute: vi.fn(),
  noop: vi.fn(),
  patch: vi.fn(),
  startViewTransition: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  clearTransitioning: mocks.clearTransitioning,
  getTransitioning: mocks.getTransitioning,
  setTransitioning: mocks.setTransitioning,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/noop.mts", () => ({ noop: mocks.noop }));

vi.mock("./patchers.mts", () => ({ patch: mocks.patch }));

import { addTransition, startTransition } from "./transition.mts";

describe("transition", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.getTransitioning.mockReturnValue(false);
    mocks.attribute.mockReturnValue(undefined);
    mocks.startViewTransition.mockImplementation((callback: () => void) => {
      callback();
      return { finished: Promise.resolve() };
    });

    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: mocks.startViewTransition,
    });
  });

  afterEach(async () => {
    mocks.getTransitioning.mockReturnValue(false);
    startTransition();

    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();

    delete (document as any).startViewTransition;
  });

  describe("addTransition", () => {
    it("returns false when view transitions are unsupported", () => {
      delete (document as any).startViewTransition;

      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      expect(addTransition(el, nodes)).toBe(false);
      expect(mocks.attribute).not.toHaveBeenCalled();
      expect(mocks.patch).not.toHaveBeenCalled();
    });

    it("returns false when the element has no transition attribute", () => {
      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      expect(addTransition(el, nodes)).toBeUndefined();

      expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(el, "transition");
      expect(mocks.patch).not.toHaveBeenCalled();
    });

    it("queues the update when the element has a transition attribute", () => {
      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      mocks.attribute.mockReturnValue({ value: "" });

      expect(addTransition(el, nodes)).toBe(1);

      expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(el, "transition");
      expect(mocks.patch).not.toHaveBeenCalled();

      startTransition();

      expect(mocks.patch).toHaveBeenCalledExactlyOnceWith(el, nodes);
    });

    it("queues multiple updates in order", () => {
      const first = document.createElement("div");
      const second = document.createElement("section");
      const firstNodes = [document.createTextNode("first")];
      const secondNodes = [document.createTextNode("second")];

      mocks.attribute.mockReturnValue({ value: "" });

      expect(addTransition(first, firstNodes)).toBe(1);
      expect(addTransition(second, secondNodes)).toBe(2);

      startTransition();

      expect(mocks.patch).toHaveBeenNthCalledWith(1, first, firstNodes);
      expect(mocks.patch).toHaveBeenNthCalledWith(2, second, secondNodes);
    });
  });

  describe("startTransition", () => {
    it("does nothing when no updates are queued", () => {
      startTransition();

      expect(mocks.getTransitioning).toHaveBeenCalledOnce();
      expect(mocks.setTransitioning).not.toHaveBeenCalled();
      expect(mocks.startViewTransition).not.toHaveBeenCalled();
      expect(mocks.patch).not.toHaveBeenCalled();
    });

    it("starts a view transition and processes queued updates", () => {
      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      mocks.attribute.mockReturnValue({ value: "" });
      addTransition(el, nodes);

      startTransition();

      expect(mocks.setTransitioning).toHaveBeenCalledOnce();
      expect(mocks.startViewTransition).toHaveBeenCalledOnce();
      expect(mocks.patch).toHaveBeenCalledExactlyOnceWith(el, nodes);
    });

    it("does not start another transition while one is active", () => {
      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      mocks.attribute.mockReturnValue({ value: "" });
      addTransition(el, nodes);
      mocks.getTransitioning.mockReturnValue(true);

      startTransition();

      expect(mocks.startViewTransition).not.toHaveBeenCalled();
      expect(mocks.setTransitioning).not.toHaveBeenCalled();
      expect(mocks.patch).not.toHaveBeenCalled();
    });

    it("clears the transitioning flag when the transition finishes", async () => {
      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      mocks.attribute.mockReturnValue({ value: "" });
      addTransition(el, nodes);

      startTransition();

      await Promise.resolve();
      await Promise.resolve();

      expect(mocks.clearTransitioning).toHaveBeenCalledOnce();
    });

    it("ignores a rejected transition promise", async () => {
      const error = new Error("transition failed");
      const el = document.createElement("div");
      const nodes = [document.createTextNode("content")];

      mocks.attribute.mockReturnValue({ value: "" });
      mocks.startViewTransition.mockImplementation((callback: () => void) => {
        callback();
        return { finished: Promise.reject(error) };
      });

      addTransition(el, nodes);
      startTransition();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(mocks.noop).toHaveBeenCalledOnce();
      expect(mocks.clearTransitioning).toHaveBeenCalledOnce();
    });
  });
});
