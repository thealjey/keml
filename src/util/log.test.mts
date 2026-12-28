import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("./attribute.mts", () => ({ attribute: mocks.attribute }));

import { log } from "./log.mts";

describe("log", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("logs the element and supplied data when the log attribute exists", () => {
    const el = document.createElement("div");
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});
    const data = ["message", { value: 42 }];

    mocks.attribute.mockReturnValue({ value: "" });

    log(el, ...data);

    expect(mocks.attribute).toHaveBeenCalledWith(el, "log");
    expect(consoleLog).toHaveBeenCalledWith(el, ...data);

    consoleLog.mockRestore();
  });

  it("does nothing when the log attribute is absent", () => {
    const el = document.createElement("div");
    const consoleLog = vi.spyOn(console, "log").mockImplementation(() => {});

    mocks.attribute.mockReturnValue(null);

    log(el, "message");

    expect(mocks.attribute).toHaveBeenCalledWith(el, "log");
    expect(consoleLog).not.toHaveBeenCalled();

    consoleLog.mockRestore();
  });
});
