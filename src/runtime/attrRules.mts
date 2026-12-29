import {
  abortElements,
  cancelElements,
  discoverQueue,
  fetchElements,
  getOnDragEnter,
  getOnDragStart,
  getOnEvent,
  ifColonElements,
  ifElements,
  linkElements,
  markRefDirty,
  markStateDirty,
  navigateElements,
  onNavigateElements,
  pushAttrEvent,
  refElements,
  renderElements,
  resetElements,
  scrollElements,
  setFocusElement,
  setNeedsSse,
  sseElements,
} from "../data.mts";
import { intersectionObserver } from "../event/intersectionObserver.mts";
import { onDragEnd } from "../event/onDragEnd.mts";
import { onDragLeave } from "../event/onDragLeave.mts";
import { onDragOver } from "../event/onDragOver.mts";
import { onDrop } from "../event/onDrop.mts";
import { resizeObserver } from "../event/resizeObserver.mts";
import { methodAttrs } from "../network/K_URL.mts";
import { attribute } from "../util/attribute.mts";
import { add, del, observe, push, unobserve } from "../util/bind.mts";
import { delegateEvent } from "../util/delegateEvent.mts";
import { presentAttrGate } from "../util/presentAttrGate.mts";
import { unary } from "../util/unary.mts";

const formField = ["INPUT", "SELECT", "TEXTAREA"];

/**
 * Defines how runtime behavior is attached to and removed from elements
 * as their attributes change.
 *
 * Rules can register elements for runtime processing, initialize or clean up
 * observers and requests, schedule state and reference updates, and serialize
 * attribute values into form data.
 */
export const attrRules: AttrRule[] = [
  {
    match: ["if:intersects", "ref:height", "ref:width"],
    gate: ({ sizeEntry }) => !sizeEntry,
    added(target) {
      const contentRect = target.getBoundingClientRect();
      const borderBoxSize: ResizeObserverSize[] = [
        { blockSize: contentRect.height, inlineSize: contentRect.width },
      ];

      target.sizeEntry = {
        borderBoxSize,
        contentBoxSize: borderBoxSize,
        devicePixelContentBoxSize: borderBoxSize,
        contentRect,
        target,
      };
    },
  },
  {
    match: "if:intersects",
    gate: ({ isIntersecting }) => isIntersecting == null,
    added(el) {
      const { top, right, bottom, left } = el.sizeEntry.contentRect;

      el.isIntersecting =
        bottom > 0 && right > 0 && left < innerWidth && top < innerHeight;
    },
  },
  {
    match: "accept",
    collectFormTransferItems: (el, _name, context) =>
      context?.formTransferItems?.push(el),
  },
  {
    gate: el => (el as HTMLElement).draggable,
    added() {
      delegateEvent("dragstart", getOnDragStart());
      delegateEvent("dragend", onDragEnd);
    },
  },
  {
    match: ["dropzone", "if:dropping"],
    added() {
      delegateEvent("dragenter", getOnDragEnter());
      delegateEvent("dragleave", onDragLeave);
      delegateEvent("dragover", onDragOver);
      delegateEvent("drop", onDrop);
    },
  },
  { match: "abort", added: add(abortElements), removed: del(abortElements) },
  { match: "autofocus", added: setFocusElement },
  { match: "cancel", added: add(cancelElements), removed: del(cancelElements) },
  { match: "fetch", added: add(fetchElements), removed: del(fetchElements) },
  { match: "fetch", removed: ({ resolverQueue }) => resolverQueue?.abort() },
  { match: "if", added: add(ifElements), removed: del(ifElements) },
  {
    match: ["if", /^if:/],
    added: markStateDirty,
    removed: markStateDirty,
    changed: markStateDirty,
  },
  {
    match: /^if:/,
    added: add(ifColonElements),
    removedNode: del(ifColonElements),
  },
  { match: /^if:/, gate: presentAttrGate, removedAttr: del(ifColonElements) },
  {
    match: ["if:intersects", "on:conceal", "on:reveal"],
    added: observe(intersectionObserver),
    removedNode: unobserve(intersectionObserver),
  },
  {
    match: ["if:intersects", "on:conceal", "on:reveal"],
    gate: presentAttrGate,
    removedAttr: unobserve(intersectionObserver),
  },
  { match: /^link:/, added: add(linkElements), removedNode: del(linkElements) },
  { match: /^link:/, gate: presentAttrGate, removedAttr: del(linkElements) },
  {
    match: [/^link:/, /^ref:/],
    added: markRefDirty,
    removed: markRefDirty,
    changed: markRefDirty,
  },
  {
    match: "navigate",
    added: add(navigateElements),
    removed: del(navigateElements),
  },
  {
    match: /^on:/,
    added: (_el, name) => delegateEvent(name.slice(3), getOnEvent()),
  },
  {
    gate: (el, name) => attribute(el, `on:attr:${name}`),
    addedAttr: pushAttrEvent,
    removedAttr: pushAttrEvent,
    changed: pushAttrEvent,
  },
  { match: "on:discover", added: unary(push(discoverQueue)) },
  {
    match: "on:navigate",
    added: add(onNavigateElements),
    removed: del(onNavigateElements),
  },
  { match: /^ref:/, added: add(refElements), removedNode: del(refElements) },
  { match: /^ref:/, gate: presentAttrGate, removedAttr: del(refElements) },
  {
    match: ["ref:height", "ref:width"],
    added: unary(observe(resizeObserver)),
    removedNode: unobserve(resizeObserver),
  },
  {
    match: ["ref:height", "ref:width"],
    gate: presentAttrGate,
    removedAttr: unobserve(resizeObserver),
  },
  {
    gate: (el, name) => attribute(el, `ref:${name}`),
    added: markRefDirty,
    removed: markRefDirty,
    changed: markRefDirty,
  },
  { match: "render", added: add(renderElements), removed: del(renderElements) },
  { match: "reset", added: add(resetElements), removed: del(resetElements) },
  { match: "scroll", added: add(scrollElements), removed: del(scrollElements) },
  { match: "sse", added: add(sseElements), removed: del(sseElements) },
  {
    match: "sse",
    added: setNeedsSse,
    removed: setNeedsSse,
    changed: setNeedsSse,
  },
  {
    match: methodAttrs.concat("credentials"),
    gate: el => attribute(el, "sse"),
    added: setNeedsSse,
    removed: setNeedsSse,
    changed: setNeedsSse,
  },
  {
    match: "value",
    gate: el => !formField.includes(el.tagName) && attribute(el, "name"),
    serialize: (el, name, context) =>
      context?.formData?.append(
        attribute(el, "name")!.value,
        attribute(el, name)!.value,
      ),
  },
];
