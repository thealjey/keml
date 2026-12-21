import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  onEvent: vi.fn(),
  fireNavigate: vi.fn(),
  render: vi.fn(),
  traverseAttributes: vi.fn(),
  stop: vi.fn(),
  noop: vi.fn(),
  mutationObserver: { observe: vi.fn() },
}));

vi.mock("../event/onEvent.mts", () => ({ onEvent: mocks.onEvent }));

vi.mock("../event/fireNavigate.mts", () => ({
  fireNavigate: mocks.fireNavigate,
}));

vi.mock("../render/render.mts", () => ({ render: mocks.render }));

vi.mock("../util/noop.mts", () => ({ noop: mocks.noop }));

vi.mock("./traverseAttributes.mts", () => ({
  traverseAttributes: mocks.traverseAttributes,
}));

vi.mock("./mutationObserver.mts", () => ({
  mutationObserver: mocks.mutationObserver,
}));

vi.mock("../network/SseManager.mts", () => ({
  SseManager: {
    get instance() {
      return { stop: mocks.stop };
    },
  },
}));

import { MutationType, getOnEvent, setOnEvent } from "../data.mts";
import { bootstrap } from "./bootstrap.mts";

describe("bootstrap", () => {
  let cookieSet: ReturnType<typeof vi.fn>;
  let documentAdd: ReturnType<typeof vi.spyOn>;
  let windowAdd: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    cookieSet = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("cookieStore", { set: cookieSet });

    documentAdd = vi.spyOn(document, "addEventListener");
    windowAdd = vi.spyOn(window, "addEventListener");

    for (const mock of Object.values(mocks)) {
      if (typeof mock === "function" && "mockClear" in mock) {
        mock.mockClear();
      }
    }

    mocks.mutationObserver.observe.mockClear();
    setOnEvent(vi.fn());
  });

  afterEach(() => {
    documentAdd.mockRestore();
    windowAdd.mockRestore();
    vi.unstubAllGlobals();
  });

  it("sets the timezone cookie", () => {
    bootstrap();

    expect(cookieSet).toHaveBeenCalledWith({
      name: "tzo",
      value: String(new Date().getTimezoneOffset()),
      expires: Number.MAX_SAFE_INTEGER,
      sameSite: "lax",
    });
  });

  it("handles a rejected cookie write", async () => {
    const error = new Error("cookie write failed");
    cookieSet.mockRejectedValue(error);

    bootstrap();

    await Promise.resolve();

    expect(mocks.noop).toHaveBeenCalledWith(error);
  });

  it("registers the event handler", () => {
    bootstrap();

    expect(getOnEvent()).toBe(mocks.onEvent);
  });

  it("traverses the initial document", () => {
    bootstrap();

    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      MutationType.ADDED | MutationType.ADDED_NODE,
      document.childNodes,
    );
  });

  it("starts observing document mutations", () => {
    bootstrap();

    expect(mocks.mutationObserver.observe).toHaveBeenCalledWith(document, {
      attributeOldValue: true,
      attributes: true,
      childList: true,
      subtree: true,
    });
  });

  it.each(["change", "input", "reset"])(
    "registers the %s listener in capture phase",
    type => {
      bootstrap();

      expect(documentAdd).toHaveBeenCalledWith(
        type,
        expect.any(Function),
        true,
      );
    },
  );

  it("registers the popstate listener in capture phase", () => {
    bootstrap();

    expect(windowAdd).toHaveBeenCalledWith(
      "popstate",
      mocks.fireNavigate,
      true,
    );
  });

  it("registers the SSE stop listener before unload", () => {
    bootstrap();

    expect(windowAdd).toHaveBeenCalledWith("beforeunload", mocks.stop, true);
  });

  it("schedules rendering", () => {
    bootstrap();

    expect(mocks.render).toHaveBeenCalledOnce();
  });
});
