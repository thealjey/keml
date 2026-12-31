import { sseElements } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { pushRenderPayload } from "../util/bind.mts";
import { K_Request } from "./K_Request.mts";
import { K_URL } from "./K_URL.mts";
import { SseSource } from "./SseSource.mts";

/**
 * Manages shared SSE connections for elements subscribed to server-sent events.
 *
 * Groups subscriptions by URL and credentials mode, allowing elements with
 * matching subscriptions to share connections. Reconciles the connection
 * registry when subscriptions change and distributes incoming documents to
 * matching elements.
 */
export class SseManager extends Map<string, readonly [SseSource, SseSource]> {
  declare private static _instance: SseManager;

  static get instance() {
    return SseManager._instance ?? (SseManager._instance = new SseManager());
  }

  /**
   * Returns the event name specified by an element's `sse` attribute.
   *
   * Defaults to `message` when the attribute is absent or empty.
   */
  getEvent(el: Element) {
    return attribute(el, "sse")?.value || "message";
  }

  /**
   * Dispatches an SSE message to elements subscribed to its event type and
   * matching the source URL and credentials.
   *
   * Each matching element receives the message data as a successful render
   * payload.
   *
   * @param source The SSE source that received the message.
   * @param type The event type of the message.
   * @param data The message data.
   */
  onMessage = (source: SseSource, type: string, data: string) => {
    for (const el of sseElements) {
      const url = new K_URL(el);
      const req = new K_Request(url);

      this.getEvent(el) === type &&
        url.href === source.url.href &&
        req.withCredentials === source.withCredentials &&
        pushRenderPayload({
          el,
          isFailure: false,
          isTimeout: false,
          results: [data],
        });
    }
  };

  /**
   * Reconciles the shared connections with the current element subscriptions.
   *
   * Removes connections with no remaining subscribers, updates existing
   * connections when their subscriptions change, and creates connections
   * for newly encountered URLs.
   */
  start() {
    const outdated = new Map<string, [Set<string>, Set<string>, K_URL]>();
    const missing = new Map<string, [Set<string>, Set<string>, K_URL]>();
    const all = new Set<string>();

    for (const el of sseElements) {
      const url = new K_URL(el);
      const req = new K_Request(url);
      const collection = this.has(url.href) ? outdated : missing;
      let entry = collection.get(url.href);

      entry || collection.set(url.href, (entry = [new Set(), new Set(), url]));
      entry[+req.withCredentials as 0 | 1].add(this.getEvent(el));

      all.add(url.href);
    }

    for (const [href, [left, right]] of this) {
      if (!all.has(href)) {
        left.clear();
        right.clear();
        this.delete(href);
      }
    }

    for (const [href, [otherLeft, otherRight]] of outdated) {
      const [left, right] = this.get(href)!;

      left.reconcileWith(otherLeft);
      right.reconcileWith(otherRight);
    }

    for (const [href, [otherLeft, otherRight, url]] of missing) {
      this.set(href, [
        new SseSource(url, false, this.onMessage, otherLeft),
        new SseSource(url, true, this.onMessage, otherRight),
      ]);
    }
  }

  /**
   * Closes all managed connections and clears the registry.
   */
  stop = () => {
    for (const [left, right] of this.values()) {
      left.clear();
      right.clear();
    }
    this.clear();
  };
}
