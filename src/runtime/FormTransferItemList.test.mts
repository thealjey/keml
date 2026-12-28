import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getAccept: vi.fn(),
  itemData: new Map<Element, unknown[]>(),
  setData: new Map<Element, Promise<unknown>[]>(),
  accept: new Map<Element, (value: unknown) => boolean>(),
}));

vi.mock("./FormTransferItem.mts", () => ({
  FormTransferItem: class {
    el: Element;
    data: unknown[];

    constructor(el: Element) {
      this.el = el;
      this.data = mocks.itemData.get(el) ?? [];
    }

    get multiple() {
      return (this.el as any).multiple ?? false;
    }

    accept(value: unknown) {
      return mocks.accept.get(this.el)?.(value) ?? false;
    }

    setData(_items: DataTransferItemList) {
      return mocks.setData.get(this.el) ?? [];
    }

    static getAccept = mocks.getAccept;
  },
}));

import { FormTransferItemList } from "./FormTransferItemList.mts";

describe("FormTransferItemList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.itemData.clear();
    mocks.setData.clear();
    mocks.accept.clear();
  });

  it("pushes a control into the list", () => {
    const list = new FormTransferItemList();
    const el = document.createElement("input");

    list.push(el);

    expect(list.items).toHaveLength(1);
    expect(list.items[0]!.el).toBe(el);
  });

  it("adds each registered item's data to the transfer list", () => {
    const list = new FormTransferItemList();
    const first = document.createElement("input");
    const second = document.createElement("input");

    mocks.itemData.set(first, [
      { type: "text/plain", data: "one" },
      { type: "text/plain", data: "two" },
    ]);
    mocks.itemData.set(second, [
      { type: "image/png", data: new File(["image"], "image.png") },
    ]);

    list.push(first);
    list.push(second);

    const add = vi.fn();
    list.add({ add } as unknown as DataTransferItemList);

    expect(add).toHaveBeenCalledTimes(3);
    expect(add).toHaveBeenNthCalledWith(1, "one", "text/plain");
    expect(add).toHaveBeenNthCalledWith(2, "two", "text/plain");
    expect(add).toHaveBeenNthCalledWith(3, expect.any(File), "image/png");
  });

  it("waits for all registered controls to finish setting data", async () => {
    const list = new FormTransferItemList();
    const first = document.createElement("input");
    const second = document.createElement("input");
    const firstPromise = Promise.resolve("first");
    const secondPromise = Promise.resolve("second");

    mocks.setData.set(first, [firstPromise]);
    mocks.setData.set(second, [secondPromise]);

    list.push(first);
    list.push(second);

    await expect(list.setData({} as DataTransferItemList)).resolves.toEqual([
      "first",
      "second",
    ]);
  });

  it("extracts compatibility descriptors from all transferred items", () => {
    const list = new FormTransferItemList();
    const first = { kind: "string", type: "text/plain" };
    const second = { kind: "file", type: "image/png" };
    const firstAccept = { kind: "string", type: "text/plain" };
    const secondAccept = { kind: "file", type: "image/png" };

    mocks.getAccept
      .mockReturnValueOnce(firstAccept)
      .mockReturnValueOnce(secondAccept);

    expect(
      list.getAccepts([first, second] as unknown as DataTransferItemList),
    ).toEqual([firstAccept, secondAccept]);

    expect(mocks.getAccept).toHaveBeenNthCalledWith(1, first);
    expect(mocks.getAccept).toHaveBeenNthCalledWith(2, second);
  });

  describe("accept", () => {
    const makeControl = (
      list: FormTransferItemList,
      options: { multiple?: boolean; accepts: (value: unknown) => boolean },
    ) => {
      const el = document.createElement("input");
      Object.defineProperty(el, "multiple", {
        configurable: true,
        value: options.multiple ?? false,
      });
      mocks.accept.set(el, options.accepts);
      list.push(el);
      return el;
    };

    const makeTransfer = (...accepts: unknown[]) => {
      mocks.getAccept.mockImplementation(value => value);
      return accepts as unknown as DataTransferItemList;
    };

    it("rejects when no registered control accepts an item", () => {
      const list = new FormTransferItemList();
      makeControl(list, { accepts: () => false });

      expect(list.accept(makeTransfer({ type: "text/plain" }))).toBe(false);
    });

    it("rejects when an item is accepted by multiple controls", () => {
      const list = new FormTransferItemList();
      makeControl(list, { accepts: () => true });
      makeControl(list, { accepts: () => true });

      expect(list.accept(makeTransfer({ type: "text/plain" }))).toBe(false);
    });

    it("accepts compatible items assigned to distinct controls", () => {
      const list = new FormTransferItemList();
      makeControl(list, {
        accepts: value => (value as any).type === "text/plain",
      });
      makeControl(list, {
        accepts: value => (value as any).type === "image/png",
      });

      expect(
        list.accept(
          makeTransfer({ type: "text/plain" }, { type: "image/png" }),
        ),
      ).toBe(true);
    });

    it("rejects multiple accepted items for a control without multiple", () => {
      const list = new FormTransferItemList();
      makeControl(list, { accepts: () => true });

      expect(
        list.accept(
          makeTransfer({ type: "text/plain" }, { type: "text/html" }),
        ),
      ).toBe(false);
    });

    it("accepts multiple items for a control with multiple", () => {
      const list = new FormTransferItemList();
      makeControl(list, { multiple: true, accepts: () => true });

      expect(
        list.accept(
          makeTransfer({ type: "text/plain" }, { type: "text/html" }),
        ),
      ).toBe(true);
    });

    it("allows unmatched items when at least one item is accepted", () => {
      const list = new FormTransferItemList();
      makeControl(list, {
        accepts: value => (value as any).type === "text/plain",
      });

      expect(
        list.accept(
          makeTransfer({ type: "text/plain" }, { type: "image/png" }),
        ),
      ).toBe(true);
    });

    it("rejects an empty transfer list", () => {
      const list = new FormTransferItemList();
      makeControl(list, { accepts: () => true });

      expect(list.accept(makeTransfer())).toBe(false);
    });
  });
});
