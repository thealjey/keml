import { attribute } from "../util/attribute.mts";
import { getAsString } from "../util/getAsString.mts";

const DELIM = /\s*,\s*/;

/**
 * Represents the transferable data associated with a form control.
 *
 * Reads transferable values from the control, checks incoming items
 * against its `accept` attribute, and applies accepted data to it.
 */
export class FormTransferItem {
  declare kind: string;
  declare types: string[];
  declare file?: HTMLInputElement;
  multiple = false;

  constructor(public el: Element) {
    this.kind =
      el instanceof HTMLInputElement && el.type === "file" ?
        ((this.multiple = el.multiple), (this.file = el), "file")
      : "string";
    this.types =
      attribute(el, "accept")?.value.trim().toLowerCase().split(DELIM) ?? [];
  }

  /**
   * Returns the control's current data in a transferable format.
   *
   * File controls produce one item per selected file. Other controls
   * produce a single string item containing their current value.
   */
  get data() {
    const type = attribute(this.el, "accept")?.value.trim().toLowerCase();
    const data = [];

    if (type) {
      if (this.file) {
        for (const file of this.file.files ?? []) {
          data.push({ type, data: file });
        }
      } else {
        data.push({
          type,
          data:
            (this.el as any).value ?? attribute(this.el, "value")?.value ?? "",
        });
      }
    }

    return data;
  }

  /**
   * Applies accepted transferred items to the control.
   *
   * Files are collected into a `DataTransfer` and assigned to the file
   * input. String items are read asynchronously and assigned to the
   * control's `value` attribute.
   *
   * @returns Promises for the string items being applied.
   */
  setData(items: DataTransferItemList) {
    const transfer = new DataTransfer();
    const strings = [];
    let accepted = false;

    for (const item of items) {
      const accept = FormTransferItem.getAccept(item);
      if (this.accept(accept)) {
        accepted = true;
        accept.file ?
          transfer.items.add(accept.file)
        : strings.push(
            getAsString(item).then(data => attribute(this.el, "value", data)),
          );
      }
    }

    accepted && this.file && (this.file.files = transfer.files);

    return strings;
  }

  /**
   * Checks whether a transferred item is compatible with this control.
   *
   * Requires matching item kinds and supports exact type matches,
   * MIME wildcards, and file extensions declared in `accept`.
   */
  accept(item: DataTransferAccept) {
    if (item.kind === this.kind) {
      for (const type of this.types) {
        if (item.type === type) {
          return true;
        }
        if (type.endsWith("/*")) {
          if (item.type.startsWith(type.slice(0, -1))) {
            return true;
          }
        } else if (type.startsWith(".")) {
          if (item.name.endsWith(type)) {
            return true;
          }
        }
      }
    }
    return false;
  }

  /**
   * Extracts the compatibility information from a transferred item.
   *
   * Normalizes its kind and MIME type. For files, also extracts the
   * file and its normalized name.
   */
  static getAccept(item: DataTransferItem) {
    const accept: DataTransferAccept = {
      kind: item.kind,
      type: item.type.trim().toLowerCase(),
      name: "",
    };

    if (item.kind === "file") {
      accept.file = item.getAsFile();
      accept.name = accept.file?.name.trim().toLowerCase() ?? "";
    }

    return accept;
  }
}
