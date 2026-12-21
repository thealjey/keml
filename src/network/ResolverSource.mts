import { log } from "../util/log.mts";
import { readDelimited } from "../util/readDelimited.mts";
import { splitMatch } from "../util/splitMatch.mts";
import { K_Request } from "./K_Request.mts";
import { K_URL } from "./K_URL.mts";

const NL = /\r\n|\r|\n/;
const COLON = /:\s?/;

/**
 * Provides an EventSource-compatible interface backed by a KEML resolver.
 *
 * Opens a request when constructed and parses the response as a stream of
 * server-sent events. Dispatches each completed event with its event name and
 * accumulated data, using `message` when no event name is specified.
 *
 * The stream is closed by aborting its request through {@link close}.
 */
export class ResolverSource extends EventTarget implements EventSource {
  declare addEventListener: <K extends keyof EventSourceEventMap>(
    type: K,
    listener: (this: EventSource, ev: EventSourceEventMap[K]) => any,
    options?: boolean | AddEventListenerOptions,
  ) => void;
  declare removeEventListener: <K extends keyof EventSourceEventMap>(
    type: K,
    listener: (this: EventSource, ev: EventSourceEventMap[K]) => any,
    options?: boolean | EventListenerOptions,
  ) => void;
  declare dispatchEvent: (event: MessageEvent<string>) => boolean;
  declare onerror: ((this: EventSource, ev: Event) => any) | null;
  declare onmessage: ((this: EventSource, ev: MessageEvent) => any) | null;
  declare onopen: ((this: EventSource, ev: Event) => any) | null;
  declare url: string;
  declare withCredentials: boolean;
  declare CONNECTING: 0;
  declare OPEN: 1;
  declare CLOSED: 2;
  declare readyState: number;

  event = "message";
  responseText = "";
  req?: K_Request;

  constructor(
    public input: K_URL,
    _eventSourceInitDict?: EventSourceInit,
  ) {
    super();
    this.start();
  }

  /**
   * Aborts the request and closes the event stream.
   */
  close() {
    this.req?.abort();
  }

  /**
   * Dispatches the accumulated data as an event and clears the buffer.
   *
   * Does nothing when no data has been accumulated.
   */
  flush() {
    if (this.responseText) {
      this.dispatchEvent(
        new MessageEvent(this.event, { data: this.responseText }),
      );
      this.responseText = "";
    }
  }

  /**
   * Processes one line from the event stream.
   *
   * An `event` field sets the name used for the next dispatched event. A
   * `data` field appends to its data, followed by a newline. A line without
   * a field separator dispatches the accumulated data and resets the event
   * name to `message`.
   */
  processMessage(message: string) {
    const match = COLON.exec(message);

    if (!match) {
      this.flush();
      this.event = "message";
      return;
    }

    const [tag, value] = splitMatch(match, message);

    if (tag === "event") {
      this.event = value;
    } else if (tag === "data") {
      this.responseText += value + "\n";
    }
  }

  /**
   * Opens the resolver request and processes its response as an event stream.
   *
   * Dispatches events as complete lines are received and flushes any
   * remaining data when the stream ends.
   */
  async start() {
    try {
      const res = await this.input.resolver(
        (this.req = new K_Request(this.input)),
      );

      for await (const messages of readDelimited(res, NL)) {
        for (const message of messages) {
          this.processMessage(message);
        }
      }
      this.flush();
    } catch (error) {
      log(this.input.el, "local SSE", error);
    }
  }
}
