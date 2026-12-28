import { FormTransferItem } from "./FormTransferItem.mts";

/**
 * Manages the transferable form items declared by a collection of elements.
 *
 * Collects data from form controls, checks incoming transfers for
 * compatibility, and applies transferred data to the controls.
 */
export class FormTransferItemList {
  items: FormTransferItem[] = [];

  /**
   * Adds an element as a transferable form control.
   *
   * Creates a FormTransferItem for the element and appends it to the list.
   */
  push(el: Element) {
    this.items.push(new FormTransferItem(el));
  }

  /**
   * Adds the current data of all registered controls to a DataTransferItemList.
   */
  add(list: DataTransferItemList) {
    for (const item of this.items) {
      for (const { data, type } of item.data) {
        list.add(data, type);
      }
    }
  }

  /**
   * Applies transferred items to all registered controls.
   *
   * Collects and waits for all asynchronous string transfers to complete.
   *
   * @returns A promise that resolves when all string transfers are complete.
   */
  setData(items: DataTransferItemList) {
    let strings: Promise<any>[] = [];

    for (const item of this.items) {
      strings = strings.concat(item.setData(items));
    }

    return Promise.all(strings);
  }

  /**
   * Checks whether the incoming items can be unambiguously assigned
   * to the registered controls.
   *
   * Rejects transfers when an item is accepted by multiple controls,
   * when no items are compatible, or when a control without `multiple`
   * would receive more than one item.
   */
  accept(list: DataTransferItemList) {
    const accepts = this.getAccepts(list);
    let accepted,
      count = 0;

    for (const accept of accepts) {
      accepted = false;
      for (const item of this.items) {
        if (item.accept(accept)) {
          // if more than one form control accepts we don't know what to do -
          // disallow
          if (accepted) {
            return false;
          }
          accepted = true;
        }
      }

      accepted && ++count;
    }

    // fully incompatible - disallow
    if (!count) {
      return false;
    }

    for (const item of this.items) {
      if (!item.multiple) {
        accepted = false;
        for (const accept of accepts) {
          if (item.accept(accept)) {
            // already accepted one - disallow
            if (accepted) {
              return false;
            }
            accepted = true;
          }
        }
      }
    }

    return true;
  }

  /**
   * Extracts the compatibility information from all transferred items.
   *
   * @returns The normalized compatibility descriptors for the items.
   */
  getAccepts(list: DataTransferItemList) {
    const accepts: DataTransferAccept[] = [];

    for (const item of list) {
      accepts.push(FormTransferItem.getAccept(item));
    }

    return accepts;
  }
}
