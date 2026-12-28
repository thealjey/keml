import { describe, expect, it, vi } from "vitest";

import { getAsString } from "./getAsString.mts";

describe("getAsString", () => {
  it("resolves with the string provided by the DataTransferItem", async () => {
    const item = {
      getAsString: vi.fn(callback => callback("transferred text")),
    } as unknown as DataTransferItem;

    await expect(getAsString(item)).resolves.toBe("transferred text");
    expect(item.getAsString).toHaveBeenCalledOnce();
  });

  it("preserves the DataTransferItem as the method's this context", async () => {
    const item = {
      value: "bound value",
      getAsString(this: { value: string }, callback: (value: string) => void) {
        callback(this.value);
      },
    } as unknown as DataTransferItem;

    await expect(getAsString(item)).resolves.toBe("bound value");
  });
});
