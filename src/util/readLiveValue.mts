import { attribute } from "./attribute.mts";

const validMeasure = [
  "borderBoxSize",
  "contentBoxSize",
  "devicePixelContentBoxSize",
  "contentRect",
] as const;

/**
 * Reads the current value of an element property or attribute.
 *
 * For `width` and `height`, returns the measured dimension using the box
 * measurement specified by the element's `measure` attribute. Defaults to
 * `borderBoxSize` when the attribute is absent or unrecognized.
 *
 * For other names, reads the corresponding DOM property when available,
 * falling back to the attribute value.
 */
export const readLiveValue = (el: Element, name: string) => {
  if (name === "width" || name === "height") {
    const { sizeEntry } = el;
    let measure = attribute(el, "measure")
      ?.value as (typeof validMeasure)[number];
    let width: number;
    let height: number;

    validMeasure.includes(measure) || (measure = validMeasure[0]);
    if (measure === validMeasure[3]) {
      ({ width, height } = sizeEntry[measure]);
    } else {
      ({ inlineSize: width, blockSize: height } = sizeEntry[measure][0]!);
    }

    return name === "width" ? width : height;
  }

  return name in el ? (el as any)[name] : attribute(el, name)?.value;
};
