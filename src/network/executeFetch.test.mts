import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  cancelDelay: vi.fn(),
  isValidEl: vi.fn(),
  ResolverQueue: vi.fn(),
  push: vi.fn(),
  resolverQueue: { push: vi.fn() },
}));

vi.mock("../util/isValidEl.mts", () => ({ isValidEl: mocks.isValidEl }));

vi.mock("./cancelDelay.mts", () => ({ cancelDelay: mocks.cancelDelay }));

vi.mock("./ResolverQueue.mts", () => ({
  ResolverQueue: class {
    constructor(...args: unknown[]) {
      mocks.ResolverQueue(...args);
      return mocks.resolverQueue;
    }
  },
}));

import { executeFetch } from "./executeFetch.mts";

describe("executeFetch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.isValidEl.mockReturnValue(true);
  });

  it("cancels the pending delay before checking validity", () => {
    const el = {} as Element;

    executeFetch(el);

    expect(mocks.cancelDelay).toHaveBeenCalledOnce();
    expect(mocks.cancelDelay).toHaveBeenCalledWith(el);
    expect(mocks.isValidEl).toHaveBeenCalledOnce();
    expect(mocks.isValidEl).toHaveBeenCalledWith(el, undefined);
    expect(mocks.cancelDelay.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.isValidEl.mock.invocationCallOrder[0]!,
    );
  });

  it("creates a resolver queue and pushes when the element is valid", () => {
    const el = {} as Element;

    executeFetch(el);

    expect(mocks.ResolverQueue).toHaveBeenCalledOnce();
    expect(mocks.ResolverQueue).toHaveBeenCalledWith(el);
    expect((el as any).resolverQueue).toBe(mocks.resolverQueue);
    expect(mocks.resolverQueue.push).toHaveBeenCalledOnce();
  });

  it("passes the submitter to the validity check", () => {
    const el = {} as Element;
    const submitter = document.createElement("button");

    executeFetch(el, submitter);

    expect(mocks.isValidEl).toHaveBeenCalledWith(el, submitter);
    expect(mocks.ResolverQueue).toHaveBeenCalledWith(el);
    expect(mocks.resolverQueue.push).toHaveBeenCalledOnce();
  });

  it("pushes to an existing resolver queue without creating another", () => {
    const push = vi.fn();
    const el = { resolverQueue: { push } } as unknown as Element;

    executeFetch(el);

    expect(mocks.ResolverQueue).not.toHaveBeenCalled();
    expect(push).toHaveBeenCalledOnce();
    expect(mocks.resolverQueue.push).not.toHaveBeenCalled();
  });

  it("does not create a resolver queue when the element is invalid", () => {
    mocks.isValidEl.mockReturnValue(false);
    const el = {} as Element;

    executeFetch(el);

    expect(mocks.ResolverQueue).not.toHaveBeenCalled();
    expect((el as any).resolverQueue).toBeUndefined();
    expect(mocks.resolverQueue.push).not.toHaveBeenCalled();
  });

  it("does not push to an existing resolver queue when the element is invalid", () => {
    mocks.isValidEl.mockReturnValue(false);
    const push = vi.fn();
    const queue = { push };
    const el = { resolverQueue: queue } as unknown as Element;

    executeFetch(el);

    expect(mocks.ResolverQueue).not.toHaveBeenCalled();
    expect(el.resolverQueue).toBe(queue);
    expect(push).not.toHaveBeenCalled();
  });
});
