import { describe, expect, it, vi } from "vitest";

vi.mock("../data.mts", () => ({ renderQueue: {} }));

import { bind } from "./bind.mts";

describe("bind", () => {
  it("invokes the named method with forwarded arguments and returns its result", () => {
    const method = vi.fn(function (this: { value: number }, amount: number) {
      return this.value + amount;
    });
    const object = { value: 10, method };

    const bound = bind("method")(object);

    expect(bound(5)).toBe(15);
    expect(method).toHaveBeenCalledOnce();
    expect(method).toHaveBeenCalledWith(5);
    expect(method.mock.instances[0]).toBe(object);
  });

  it("supports methods with multiple arguments", () => {
    const method = vi.fn((a: string, b: number) => `${a}${b}`);
    const bound = bind("method")({ method });

    expect(bound("item", 42)).toBe("item42");
    expect(method).toHaveBeenCalledWith("item", 42);
  });
});
