import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  clearTransitioning: vi.fn(),
  getTransitioning: vi.fn(),
  setTransitioning: vi.fn(),
  attribute: vi.fn(),
  noop: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  clearTransitioning: mocks.clearTransitioning,
  getTransitioning: mocks.getTransitioning,
  setTransitioning: mocks.setTransitioning,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/noop.mts", () => ({ noop: mocks.noop }));

import { addTransition, startTransition } from "./transition.mts";

describe("transition", () => {
  const realDocument = document;
  let originalDescriptor: PropertyDescriptor | undefined;
  let startViewTransition: ReturnType<typeof vi.fn>;

  const createTransitionAttribute = () =>
    realDocument.createAttribute("transition");

  const drainTransitions = async () => {
    mocks.attribute.mockReturnValue(createTransitionAttribute());
    mocks.getTransitioning.mockReturnValue(false);

    startTransition();

    const callback = startViewTransition.mock.calls.at(-1)?.[0];
    callback?.();

    await Promise.resolve();
    await Promise.resolve();
  };

  beforeEach(() => {
    mocks.clearTransitioning.mockReset();
    mocks.getTransitioning.mockReset();
    mocks.setTransitioning.mockReset();
    mocks.attribute.mockReset();
    mocks.noop.mockReset();

    mocks.getTransitioning.mockReturnValue(false);
    mocks.attribute.mockReturnValue(null);

    originalDescriptor = Object.getOwnPropertyDescriptor(
      realDocument,
      "startViewTransition",
    );

    startViewTransition = vi
      .fn()
      .mockReturnValue({ finished: Promise.resolve() });

    Object.defineProperty(realDocument, "startViewTransition", {
      configurable: true,
      writable: true,
      value: startViewTransition,
    });
  });

  afterEach(async () => {
    await drainTransitions();

    if (originalDescriptor) {
      Object.defineProperty(
        realDocument,
        "startViewTransition",
        originalDescriptor,
      );
    } else {
      Reflect.deleteProperty(realDocument, "startViewTransition");
    }
  });

  describe("addTransition", () => {
    it("does not queue updates when view transitions are unsupported", () => {
      Object.defineProperty(realDocument, "startViewTransition", {
        configurable: true,
        value: undefined,
      });

      const patcher = vi.fn();
      const el = realDocument.createElement("div");

      expect(addTransition(patcher, el, [])).toBe(false);
      expect(mocks.attribute).not.toHaveBeenCalled();
    });

    it("does not queue updates when the element has no transition attribute", () => {
      const patcher = vi.fn();
      const el = realDocument.createElement("div");

      expect(addTransition(patcher, el, [])).toBeFalsy();
      expect(mocks.attribute).toHaveBeenCalledWith(el, "transition");
    });

    it("queues an update and returns the queue length", () => {
      const patcher = vi.fn();
      const el = realDocument.createElement("div");
      const nodes: Node[] = [realDocument.createTextNode("content")];

      mocks.attribute.mockReturnValue(createTransitionAttribute());

      expect(addTransition(patcher, el, nodes)).toBe(1);
    });

    it("does not execute the patcher immediately", () => {
      const patcher = vi.fn();
      const el = realDocument.createElement("div");

      mocks.attribute.mockReturnValue(createTransitionAttribute());

      addTransition(patcher, el, []);

      expect(patcher).not.toHaveBeenCalled();
    });
  });

  describe("startTransition", () => {
    it("does nothing when no updates are queued", () => {
      startTransition();

      expect(mocks.getTransitioning).toHaveBeenCalledOnce();
      expect(mocks.setTransitioning).not.toHaveBeenCalled();
      expect(startViewTransition).not.toHaveBeenCalled();
    });

    it("does nothing when a transition is already running", () => {
      const patcher = vi.fn();
      const el = realDocument.createElement("div");

      mocks.attribute.mockReturnValue(createTransitionAttribute());
      addTransition(patcher, el, []);
      mocks.getTransitioning.mockReturnValue(true);

      startTransition();

      expect(mocks.setTransitioning).not.toHaveBeenCalled();
      expect(startViewTransition).not.toHaveBeenCalled();
      expect(patcher).not.toHaveBeenCalled();
    });

    it("starts a transition and executes queued updates", () => {
      const patcher = vi.fn();
      const el = realDocument.createElement("div");
      const nodes: Node[] = [realDocument.createTextNode("content")];

      mocks.attribute.mockReturnValue(createTransitionAttribute());
      addTransition(patcher, el, nodes);

      startTransition();

      expect(mocks.setTransitioning).toHaveBeenCalledOnce();
      expect(startViewTransition).toHaveBeenCalledOnce();

      startViewTransition.mock.calls[0]![0]();

      expect(patcher).toHaveBeenCalledOnce();
      expect(patcher).toHaveBeenCalledWith(el, nodes);
    });

    it("executes all queued updates in order", () => {
      const firstPatcher = vi.fn();
      const secondPatcher = vi.fn();
      const firstEl = realDocument.createElement("div");
      const secondEl = realDocument.createElement("span");
      const firstNodes: Node[] = [realDocument.createTextNode("first")];
      const secondNodes: Node[] = [realDocument.createTextNode("second")];

      mocks.attribute.mockReturnValue(createTransitionAttribute());

      addTransition(firstPatcher, firstEl, firstNodes);
      addTransition(secondPatcher, secondEl, secondNodes);

      startTransition();
      startViewTransition.mock.calls[0]![0]();

      expect(firstPatcher).toHaveBeenCalledWith(firstEl, firstNodes);
      expect(secondPatcher).toHaveBeenCalledWith(secondEl, secondNodes);
      expect(firstPatcher.mock.invocationCallOrder[0]).toBeLessThan(
        secondPatcher.mock.invocationCallOrder[0]!,
      );
    });

    it("clears the transitioning flag when the transition finishes", async () => {
      let resolveFinished!: () => void;

      startViewTransition.mockReturnValue({
        finished: new Promise<void>(resolve => {
          resolveFinished = resolve;
        }),
      });

      const el = realDocument.createElement("div");
      mocks.attribute.mockReturnValue(createTransitionAttribute());

      addTransition(vi.fn(), el, []);
      startTransition();

      expect(mocks.clearTransitioning).not.toHaveBeenCalled();

      resolveFinished();
      await Promise.resolve();
      await Promise.resolve();

      expect(mocks.clearTransitioning).toHaveBeenCalledOnce();
    });

    it("passes rejected transition completion to noop and clears the flag", async () => {
      const error = new Error("transition failed");
      const finished = Promise.reject(error);
      const rejection = finished.catch(reason => reason);

      startViewTransition.mockReturnValue({ finished });

      const el = realDocument.createElement("div");
      mocks.attribute.mockReturnValue(createTransitionAttribute());

      addTransition(vi.fn(), el, []);
      startTransition();

      await rejection;
      await Promise.resolve();
      await Promise.resolve();

      expect(mocks.noop).toHaveBeenCalledWith(error);
      expect(mocks.clearTransitioning).toHaveBeenCalledOnce();
    });
  });
});
