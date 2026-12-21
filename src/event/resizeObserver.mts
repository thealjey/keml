import { markRefDirty } from "../data.mts";

/**
 * Updates the recorded size of observed elements.
 *
 * Entries with zero dimensions are ignored unless their targets have an
 * offset parent. Marks references as dirty if at least one entry is accepted.
 */
export const onResize = (entries: ResizeObserverEntry[]) => {
  let target, width, height;
  let changed = false;

  for (const entry of entries) {
    ({
      target,
      contentRect: { width, height },
    } = entry);
    if (width || height || (target as HTMLElement).offsetParent != null) {
      target.sizeEntry = entry;
      changed = true;
    }
  }

  changed && markRefDirty();
};

export const resizeObserver = new ResizeObserver(onResize);
