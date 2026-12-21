import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ queues: [] as any[] }));

vi.mock("./ResolverQueue.mts", () => ({
  ResolverQueue: class {
    push = vi.fn();

    constructor(public el: Element) {
      mocks.queues.push(this);
    }
  },
}));

import { onceQueue } from "../data.mts";
import { executeFetch } from "./executeFetch.mts";

describe("executeFetch", () => {
  beforeEach(() => {
    onceQueue.length = 0;
    mocks.queues.length = 0;
  });

  it("cancels a pending delay before executing", () => {
    vi.useFakeTimers();

    const el = document.createElement("div");
    const timeoutId = setTimeout(() => {}, 1000);
    el.timeoutId = timeoutId;

    executeFetch(el);

    expect(el.timeoutId).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);

    vi.useRealTimers();
  });

  it("does not execute an invalid element", () => {
    const el = document.createElement("form");
    el.checkValidity = vi.fn(() => false);

    executeFetch(el);

    expect(mocks.queues).toHaveLength(0);
  });

  it("executes an element without a checkValidity method", () => {
    const el = document.createElement("div");

    executeFetch(el);

    // @ts-ignore
    expect(el.resolverQueue.push).toHaveBeenCalledOnce();
  });

  it("adds an element with the once attribute to onceQueue", () => {
    const el = document.createElement("div");
    el.setAttribute("once", "");

    executeFetch(el);

    expect(onceQueue).toEqual([el]);
  });

  it("does not add an element without the once attribute to onceQueue", () => {
    const el = document.createElement("div");

    executeFetch(el);

    expect(onceQueue).toEqual([]);
  });

  it("reuses an existing resolver queue", () => {
    const el = document.createElement("div");
    const queue = { push: vi.fn() };
    // @ts-ignore
    el.resolverQueue = queue;

    executeFetch(el);

    expect(el.resolverQueue).toBe(queue);
    expect(queue.push).toHaveBeenCalledOnce();
    expect(mocks.queues).toHaveLength(0);
  });

  it("creates and pushes a resolver queue when none exists", () => {
    const el = document.createElement("div");

    executeFetch(el);

    expect(mocks.queues).toHaveLength(1);
    expect(mocks.queues[0].el).toBe(el);
    expect(mocks.queues[0].push).toHaveBeenCalledOnce();
  });
});
