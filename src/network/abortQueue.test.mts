import { describe, expect, it, vi } from "vitest";

import { abortQueue } from "./abortQueue.mts";

describe("abortQueue", () => {
  it("aborts the element's resolver queue", () => {
    const abort = vi.fn();
    const el = { resolverQueue: { abort } } as unknown as Element;

    abortQueue(el);

    expect(abort).toHaveBeenCalledOnce();
    expect(abort).toHaveBeenCalledWith();
  });

  it("does nothing when the element has no resolver queue", () => {
    const el = {} as Element;

    expect(() => abortQueue(el)).not.toThrow();
  });

  it("does nothing when the resolver queue is undefined", () => {
    const el = { resolverQueue: undefined } as unknown as Element;

    expect(() => abortQueue(el)).not.toThrow();
  });
});
