import { notNil } from "./notNil.mts";

const attrBehavior = {
  value: (value: string | null) => value ?? "",
  checked: notNil,
  selected: notNil,
};

/**
 * Reads or modifies an element's attribute.
 *
 * When called without a value, returns the attribute if present, or `null`
 * otherwise. When given a value, sets or updates the attribute; a `null`
 * value removes it.
 *
 * Also synchronizes the corresponding DOM property where necessary.
 */
export const attribute = (
  el: Element,
  what: string | Attr,
  value?: string | null,
) => {
  let name, attr, resolve;

  if (typeof what === "string") {
    name = what;
    attr = el.getAttributeNode?.(name);
  } else {
    name = what.name;
    attr = what;
  }

  if (value === undefined) {
    return attr;
  }

  if (!attr) {
    value == null || el.setAttribute(name, value);
  } else if (value == null) {
    el.removeAttributeNode(attr);
  } else if (attr.value != value) {
    attr.value = value;
  }

  if (
    (resolve = attrBehavior[name as keyof typeof attrBehavior]) &&
    name in el
  ) {
    const newValue = resolve(value);
    (el as any)[name] == newValue || ((el as any)[name] = newValue);
  }
};
