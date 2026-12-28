/**
 * Reads a string from a DataTransferItem as a promise.
 */
export const getAsString = (item: DataTransferItem) =>
  new Promise<string>(item.getAsString.bind(item));
