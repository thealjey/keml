import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateRefDirty: vi.fn(),
  setOnDragEnter: vi.fn(),
  setOnDragStart: vi.fn(),
  setOnEvent: vi.fn(),
  createBroadcastChannel: vi.fn(),
  fireNavigate: vi.fn(),
  onDragEnter: vi.fn(),
  onDragStart: vi.fn(),
  onEvent: vi.fn(),
  stop: vi.fn(),
  render: vi.fn(),
  observe: vi.fn(),
  noop: vi.fn(),
  defineStatefulElement: vi.fn(),
  defineStatefulQueue: vi.fn(),
  mutationObserver: {},
  traverseAttributes: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  MutationType: { ADDED: 1, ADDED_NODE: 2 },
  markStateRefDirty: mocks.markStateRefDirty,
  setOnDragEnter: mocks.setOnDragEnter,
  setOnDragStart: mocks.setOnDragStart,
  setOnEvent: mocks.setOnEvent,
  createBroadcastChannel: mocks.createBroadcastChannel,
}));

vi.mock("../event/fireNavigate.mts", () => ({
  fireNavigate: mocks.fireNavigate,
}));

vi.mock("../event/onDragEnter.mts", () => ({ onDragEnter: mocks.onDragEnter }));

vi.mock("../event/onDragStart.mts", () => ({ onDragStart: mocks.onDragStart }));

vi.mock("../event/onEvent.mts", () => ({ onEvent: mocks.onEvent }));

vi.mock("../network/SseManager.mts", () => ({
  SseManager: {
    get instance() {
      return { stop: mocks.stop };
    },
  },
}));

vi.mock("../render/render.mts", () => ({ render: mocks.render }));

vi.mock("../util/bind.mts", () => ({ observe: mocks.observe }));

vi.mock("../util/noop.mts", () => ({ noop: mocks.noop }));

vi.mock("./defineStateful.mts", () => ({
  defineStatefulElement: mocks.defineStatefulElement,
  defineStatefulQueue: mocks.defineStatefulQueue,
}));

vi.mock("./mutationObserver.mts", () => ({
  mutationObserver: mocks.mutationObserver,
}));

vi.mock("./traverseAttributes.mts", () => ({
  traverseAttributes: mocks.traverseAttributes,
}));

import { bootstrap } from "./bootstrap.mts";

describe("bootstrap", () => {
  let cookieSet: ReturnType<typeof vi.fn>;
  let observeDocument: ReturnType<typeof vi.fn>;
  let originalCookieStore: PropertyDescriptor | undefined;

  beforeEach(() => {
    vi.clearAllMocks();

    cookieSet = vi.fn().mockResolvedValue(undefined);
    observeDocument = vi.fn();

    mocks.observe.mockReturnValue(observeDocument);

    originalCookieStore = Object.getOwnPropertyDescriptor(
      globalThis,
      "cookieStore",
    );

    Object.defineProperty(globalThis, "cookieStore", {
      configurable: true,
      value: { set: cookieSet },
    });
  });

  afterEach(() => {
    if (originalCookieStore) {
      Object.defineProperty(globalThis, "cookieStore", originalCookieStore);
    } else {
      Reflect.deleteProperty(globalThis, "cookieStore");
    }
  });

  it("sets the timezone cookie and handles rejection", async () => {
    const error = new Error("cookie failure");
    cookieSet.mockRejectedValue(error);

    bootstrap();
    await Promise.resolve();

    expect(cookieSet).toHaveBeenCalledWith({
      name: "tzo",
      value: new Date().getTimezoneOffset() + "",
      expires: Number.MAX_SAFE_INTEGER,
      sameSite: "lax",
    });

    expect(mocks.noop).toHaveBeenCalledWith(error);
  });

  it("registers delegated event handlers", () => {
    bootstrap();

    expect(mocks.setOnEvent).toHaveBeenCalledWith(mocks.onEvent);
    expect(mocks.setOnDragStart).toHaveBeenCalledWith(mocks.onDragStart);
    expect(mocks.setOnDragEnter).toHaveBeenCalledWith(mocks.onDragEnter);
  });

  it("traverses the existing document", () => {
    bootstrap();

    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      1 | 2,
      document.childNodes,
    );
  });

  it("starts observing document mutations", () => {
    bootstrap();

    expect(mocks.observe).toHaveBeenCalledWith(mocks.mutationObserver);

    expect(observeDocument).toHaveBeenCalledWith(document, {
      attributeOldValue: true,
      attributes: true,
      childList: true,
      subtree: true,
    });
  });

  it("defines stateful element properties", () => {
    bootstrap();

    expect(mocks.defineStatefulElement).toHaveBeenCalledWith([
      "isIntersecting",
      "isDragging",
      "isDropping",
    ]);
  });

  it("defines stateful queue properties", () => {
    bootstrap();

    expect(mocks.defineStatefulQueue).toHaveBeenCalledWith([
      "isLoading",
      "isFailure",
      "isTimeout",
    ]);
  });

  it.each(["change", "input", "reset"])(
    "registers a capturing %s listener",
    type => {
      const addEventListener = vi.spyOn(document, "addEventListener");

      try {
        bootstrap();

        expect(addEventListener).toHaveBeenCalledWith(
          type,
          mocks.markStateRefDirty,
          true,
        );
      } finally {
        addEventListener.mockRestore();
      }
    },
  );

  it("registers navigation and unload listeners", () => {
    const addEventListener = vi.spyOn(globalThis, "addEventListener");

    try {
      bootstrap();

      expect(addEventListener).toHaveBeenCalledWith(
        "popstate",
        mocks.fireNavigate,
        true,
      );

      expect(addEventListener).toHaveBeenCalledWith(
        "beforeunload",
        mocks.stop,
        true,
      );
    } finally {
      addEventListener.mockRestore();
    }
  });

  it("creates the broadcast channel", () => {
    bootstrap();

    expect(mocks.createBroadcastChannel).toHaveBeenCalledOnce();
  });

  it("schedules the initial render", () => {
    bootstrap();

    expect(mocks.render).toHaveBeenCalledOnce();
  });
});
