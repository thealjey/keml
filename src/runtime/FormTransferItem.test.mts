import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn(), getAsString: vi.fn() }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/getAsString.mts", () => ({ getAsString: mocks.getAsString }));

import { FormTransferItem } from "./FormTransferItem.mts";

describe("FormTransferItem", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.attribute.mockImplementation(
      (el: Element, name: string, value?: string | null) => {
        if (value !== undefined) {
          if (value === null) el.removeAttribute(name);
          else el.setAttribute(name, value);
          return null;
        }

        return el.getAttributeNode(name);
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("constructor", () => {
    it("creates a string item and normalizes accepted types", () => {
      const el = document.createElement("input");
      el.setAttribute("accept", " TEXT/PLAIN, IMAGE/PNG ");

      const item = new FormTransferItem(el);

      expect(item.kind).toBe("string");
      expect(item.types).toEqual(["text/plain", "image/png"]);
      expect(item.multiple).toBe(false);
      expect(item.file).toBeUndefined();
    });

    it("identifies file inputs and preserves their multiple setting", () => {
      const el = document.createElement("input");
      el.type = "file";
      el.multiple = true;

      const item = new FormTransferItem(el);

      expect(item.kind).toBe("file");
      expect(item.file).toBe(el);
      expect(item.multiple).toBe(true);
    });

    it("uses an empty type list when accept is absent", () => {
      const item = new FormTransferItem(document.createElement("div"));

      expect(item.types).toEqual([]);
    });
  });

  describe("data", () => {
    it("returns the current value of a string control", () => {
      const el = document.createElement("input");
      el.value = "hello";
      el.setAttribute("accept", "TEXT/PLAIN");

      expect(new FormTransferItem(el).data).toEqual([
        { type: "text/plain", data: "hello" },
      ]);
    });

    it("falls back to the value attribute when the property is nullish", () => {
      const el = document.createElement("div");
      el.setAttribute("accept", "text/plain");
      el.setAttribute("value", "fallback");

      expect(new FormTransferItem(el).data).toEqual([
        { type: "text/plain", data: "fallback" },
      ]);
    });

    it("uses an empty string when no value is available", () => {
      const el = document.createElement("div");
      el.setAttribute("accept", "text/plain");

      expect(new FormTransferItem(el).data).toEqual([
        { type: "text/plain", data: "" },
      ]);
    });

    it("returns no data when accept is empty or absent", () => {
      const el = document.createElement("input");
      el.value = "hello";

      expect(new FormTransferItem(el).data).toEqual([]);

      el.setAttribute("accept", "  ");

      expect(new FormTransferItem(el).data).toEqual([]);
    });

    it("returns one item for each selected file", () => {
      const el = document.createElement("input");
      el.type = "file";
      el.setAttribute("accept", " IMAGE/* ");

      const first = new File(["one"], "one.png", { type: "image/png" });
      const second = new File(["two"], "two.jpg", { type: "image/jpeg" });

      Object.defineProperty(el, "files", {
        configurable: true,
        value: [first, second],
      });

      expect(new FormTransferItem(el).data).toEqual([
        { type: "image/*", data: first },
        { type: "image/*", data: second },
      ]);
    });
  });

  describe("accept", () => {
    it("accepts exact MIME types", () => {
      const el = document.createElement("input");
      el.setAttribute("accept", "text/plain");

      expect(
        new FormTransferItem(el).accept({
          kind: "string",
          type: "text/plain",
          name: "",
        }),
      ).toBe(true);
    });

    it("accepts MIME wildcards", () => {
      const el = document.createElement("input");
      el.setAttribute("accept", "image/*");

      expect(
        new FormTransferItem(el).accept({
          kind: "string",
          type: "image/png",
          name: "",
        }),
      ).toBe(true);
    });

    it("accepts matching file extensions", () => {
      const el = document.createElement("input");
      el.type = "file";
      el.setAttribute("accept", ".png");

      expect(
        new FormTransferItem(el).accept({
          kind: "file",
          type: "image/png",
          name: "photo.png",
        }),
      ).toBe(true);
    });

    it("rejects incompatible kinds, types, and extensions", () => {
      const el = document.createElement("input");
      el.type = "file";
      el.setAttribute("accept", ".png");

      const item = new FormTransferItem(el);

      expect(
        item.accept({ kind: "string", type: "image/png", name: "photo.png" }),
      ).toBe(false);

      expect(
        item.accept({ kind: "file", type: "image/jpeg", name: "photo.jpg" }),
      ).toBe(false);
    });
  });

  describe("setData", () => {
    class MockDataTransfer {
      added: File[] = [];

      items = { add: (file: File) => this.added.push(file) };

      get files() {
        return this.added;
      }
    }

    beforeEach(() => {
      vi.stubGlobal("DataTransfer", MockDataTransfer);
    });

    it("applies accepted string items asynchronously", async () => {
      const el = document.createElement("input");
      el.setAttribute("accept", "text/plain");

      mocks.getAsString.mockResolvedValue("transferred");

      const item = new FormTransferItem(el);
      const dataItem = {
        kind: "string",
        type: "text/plain",
      } as DataTransferItem;

      const promises = item.setData([
        dataItem,
      ] as unknown as DataTransferItemList);

      expect(mocks.getAsString).toHaveBeenCalledWith(dataItem);

      await Promise.all(promises);

      expect(el.getAttribute("value")).toBe("transferred");
    });

    it("ignores incompatible items", () => {
      const el = document.createElement("input");
      el.setAttribute("accept", "text/plain");

      const item = new FormTransferItem(el);
      const dataItem = {
        kind: "string",
        type: "image/png",
      } as DataTransferItem;

      expect(
        item.setData([dataItem] as unknown as DataTransferItemList),
      ).toEqual([]);

      expect(mocks.getAsString).not.toHaveBeenCalled();
    });

    it("adds accepted files to the file input", () => {
      const el = document.createElement("input");
      el.type = "file";
      el.setAttribute("accept", "image/*");

      Object.defineProperty(el, "files", {
        configurable: true,
        writable: true,
        value: [],
      });

      const file = new File(["image"], "image.png", { type: "image/png" });

      const dataItem = {
        kind: "file",
        type: "image/png",
        getAsFile: () => file,
      } as DataTransferItem;

      const item = new FormTransferItem(el);

      expect(
        item.setData([dataItem] as unknown as DataTransferItemList),
      ).toEqual([]);

      expect(el.files).toEqual([file]);
      expect(mocks.getAsString).not.toHaveBeenCalled();
    });
  });

  describe("getAccept", () => {
    it("normalizes string item metadata", () => {
      expect(
        FormTransferItem.getAccept({
          kind: "string",
          type: " TEXT/PLAIN ",
        } as DataTransferItem),
      ).toEqual({ kind: "string", type: "text/plain", name: "" });
    });

    it("extracts and normalizes file metadata", () => {
      const file = new File(["data"], " PHOTO.PNG ", { type: "image/png" });

      expect(
        FormTransferItem.getAccept({
          kind: "file",
          type: " IMAGE/PNG ",
          getAsFile: () => file,
        } as DataTransferItem),
      ).toEqual({ kind: "file", type: "image/png", name: "photo.png", file });
    });

    it("handles file items without an associated file", () => {
      expect(
        FormTransferItem.getAccept({
          kind: "file",
          type: " IMAGE/PNG ",
          getAsFile: () => null,
        } as DataTransferItem),
      ).toEqual({ kind: "file", type: "image/png", name: "", file: null });
    });
  });

  it("returns no file data when files is nullish", () => {
    const el = document.createElement("input");
    el.type = "file";
    el.setAttribute("accept", "image/*");

    Object.defineProperty(el, "files", { configurable: true, value: null });

    expect(new FormTransferItem(el).data).toEqual([]);
  });

  it("rejects MIME types that do not match the wildcard prefix", () => {
    const el = document.createElement("input");
    el.type = "file";
    el.setAttribute("accept", "image/*");

    expect(
      new FormTransferItem(el).accept({
        kind: "file",
        type: "text/plain",
        name: "file.txt",
      }),
    ).toBe(false);
  });
});
