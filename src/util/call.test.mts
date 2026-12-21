import { describe, expect, it, vi } from "vitest";
import { call } from "./call.mts";

describe("call", () => {
  it("calls the named method with the captured arguments and returns its result", () => {
    const method = vi.fn(() => "result");

    expect(call("run")(1, 2)({ run: method })).toBe("result");
    expect(method).toHaveBeenCalledExactlyOnceWith(1, 2);
  });

  it("preserves the object's this context", () => {
    const object = {
      value: 42,
      run() {
        return this.value;
      },
    };

    expect(call("run")()(object)).toBe(42);
  });
});
