import { describe, expect, it, vi } from "vitest";
import { bind } from "./bind.mts";

describe("bind", () => {
  it("calls the named method with the supplied arguments and returns its result", () => {
    const method = vi.fn(() => "result");
    // @ts-expect-error
    expect(bind("run")({ run: method })(1, 2)).toBe("result");
    expect(method).toHaveBeenCalledExactlyOnceWith(1, 2);
  });

  it("preserves the object's this context", () => {
    const object = {
      value: 42,
      run() {
        return this.value;
      },
    };

    expect(bind("run")(object)()).toBe(42);
  });
});
