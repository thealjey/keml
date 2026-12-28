import { describe, expect, it, vi } from "vitest";

import { call } from "./call.mts";

describe("call", () => {
  it("invokes the named method with the bound arguments and returns its result", () => {
    const result = {};
    const method = vi.fn(() => result);
    const object = { method };

    const invoke = call("method")("first", 42);

    expect(invoke(object)).toBe(result);
    expect(method).toHaveBeenCalledOnce();
    expect(method).toHaveBeenCalledWith("first", 42);
  });

  it("passes the supplied arguments on each invocation", () => {
    const method = vi.fn(
      (prefix: string, value: number) => `${prefix}${value}`,
    );
    const invoke = call("method")("item", 1);
    const object = { method };

    expect(invoke(object)).toBe("item1");
    expect(invoke(object)).toBe("item1");
    expect(method).toHaveBeenCalledTimes(2);
  });
});
