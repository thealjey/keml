import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateDirty: vi.fn(),
  forEach: vi.fn(() => vi.fn()),
}));

vi.mock("../data.mts", () => ({ markStateDirty: mocks.markStateDirty }));

vi.mock("../network/ResolverQueue.mts", () => ({
  ResolverQueue: class ResolverQueue {},
}));

vi.mock("../util/call.mts", () => ({ forEach: mocks.forEach }));

import { defineStatefulItem } from "./defineStateful.mts";

describe("defineStatefulItem", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("defines a stateful property on the class prototype", () => {
    class Item {}

    const result = defineStatefulItem(Item)("active");

    expect(result).toBe(Item.prototype);
    expect(Object.getOwnPropertyDescriptor(Item.prototype, "active")).toEqual({
      get: expect.any(Function),
      set: expect.any(Function),
      enumerable: false,
      configurable: false,
    });
  });

  it("returns false when the state has not been set", () => {
    class Item {}

    defineStatefulItem(Item)("active");

    // @ts-ignore
    expect(new Item().active).toBeFalsy();
  });

  it("sets the state to true and marks it dirty", () => {
    class Item {}

    defineStatefulItem(Item)("active");

    const item: any = new Item();
    item.active = true;

    expect(item.active).toBeTruthy();
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });

  it("sets the state to false and marks it dirty", () => {
    class Item {}

    defineStatefulItem(Item)("active");

    const item: any = new Item();
    item.active = true;
    mocks.markStateDirty.mockClear();

    item.active = false;

    expect(item.active).toBe(false);
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });

  it("does not mark the state dirty when assigning the current value", () => {
    class Item {}

    defineStatefulItem(Item)("active");

    const item: any = new Item();

    item.active = false;
    expect(mocks.markStateDirty).not.toHaveBeenCalled();

    item.active = true;
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();

    item.active = true;
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });

  it("does not share state between instances", () => {
    class Item {}

    defineStatefulItem(Item)("active");

    const first: any = new Item();
    const second: any = new Item();

    first.active = true;

    expect(first.active).toBeTruthy();
    expect(second.active).toBeFalsy();
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });

  it("uses a separate state key for each property", () => {
    class Item {}

    defineStatefulItem(Item)("active");
    defineStatefulItem(Item)("loading");

    const item: any = new Item();

    item.active = true;

    expect(item.active).toBeTruthy();
    expect(item.loading).toBeFalsy();
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });

  it("uses the same state key for the same property name across classes", () => {
    class First {}
    class Second {}

    defineStatefulItem(First)("active");
    defineStatefulItem(Second)("active");

    const first: any = new First();
    const second: any = new Second();

    first.active = true;

    expect(second.active).toBeFalsy();
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });
});
