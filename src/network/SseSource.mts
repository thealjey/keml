import { parseHTML } from "../util/parseHTML.mts";
import { K_URL } from "./K_URL.mts";
import { ResolverSource } from "./ResolverSource.mts";

/**
 * Manages a shared SSE connection for a set of subscribed event types.
 *
 * Opens a connection when the first event type is added and closes it when
 * the last is removed. Reuses the connection as subscriptions change and
 * dispatches received messages through the supplied callback.
 *
 * Uses the native EventSource for remote URLs and a local resolver-backed
 * source for local URLs.
 */
export class SseSource extends Set<string> {
  declare private source: InstanceType<typeof EventSource> | undefined;

  constructor(
    public readonly url: K_URL,
    public readonly withCredentials: boolean,
    private readonly onMessage: (
      source: SseSource,
      type: string,
      data: Document,
    ) => void,
    events: Set<string>,
  ) {
    super();

    for (const event of events) {
      this.add(event);
    }
  }

  private addEventListener(event: string, listener: SseEventListener) {
    this.source?.addEventListener(event, listener);
  }

  private removeEventListener(event: string, listener: SseEventListener) {
    this.source?.removeEventListener(event, listener);
  }

  private handleError = () => {
    if (this.source?.readyState === EventSource.CLOSED) {
      this.close();
      this.open();
      for (const event of this) {
        this.addEventListener(event, this.handleMessage);
      }
    }
  };

  private handleMessage = ({ type, data }: MessageEvent) =>
    this.onMessage(this, type, parseHTML(data));

  private open() {
    const Source = this.url.isRemote ? EventSource : ResolverSource;

    this.source = new Source(this.url, {
      withCredentials: this.withCredentials,
    });
    this.addEventListener("error", this.handleError);
  }

  private close() {
    for (const event of this) {
      this.removeEventListener(event, this.handleMessage);
    }
    this.removeEventListener("error", this.handleError);
    this.source?.close();
    this.source = undefined;
  }

  /**
   * Adds an event subscription.
   *
   * Opens the connection if this is the first subscription and registers
   * a listener for the specified event type.
   */
  override add(event: string) {
    const size = this.size;

    super.add(event);
    if (size !== this.size) {
      size || this.open();
      this.addEventListener(event, this.handleMessage);
    }

    return this;
  }

  /**
   * Removes an event subscription.
   *
   * Removes its listener and closes the connection when no subscriptions
   * remain.
   */
  override delete(event: string) {
    const result = super.delete(event);

    if (result) {
      this.removeEventListener(event, this.handleMessage);
      this.size || this.close();
    }

    return result;
  }

  /**
   * Removes all event subscriptions and closes the connection.
   */
  override clear() {
    this.close();
    super.clear();
  }

  /**
   * Replaces the current event subscriptions with those in another set.
   *
   * Keeps the existing connection open when subscriptions change but at
   * least one remains, avoiding unnecessary connection restarts.
   */
  reconcileWith(other: Set<string>) {
    const size = this.size;
    const obsolete = this.difference(other);
    const missing = other.difference(this);

    // does not delegate to this.add and this.delete
    // to prevent the potential unnecessary closing and reopening
    for (const event of obsolete) {
      super.delete(event);
      this.removeEventListener(event, this.handleMessage);
    }
    for (const event of missing) {
      super.add(event);
    }

    if (!size && this.size) {
      this.open();
    } else if (size && !this.size) {
      this.close();
    }

    for (const event of missing) {
      this.addEventListener(event, this.handleMessage);
    }
  }
}
