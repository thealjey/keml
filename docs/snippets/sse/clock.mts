/**
 * Does this remind you of anything?
 *
 * Exactly! This is just streaming with a special SSE format 😜
 */
async function* generate() {
  while (true) {
    yield "event: inception-clock\n";
    yield `data: ${timeSince(1716062717000).map(segment).join("")}\n`;
    yield "\n";
    await sleep(1000);
  }
}

export default ({ signal }: Request) =>
  new Response(stream(generate(), signal), {
    headers: { "Content-Type": "text/event-stream" },
  });

const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

// Boo to Chrome for not supporting ReadableStream.from
// Shame on you guys. You better straighten out soon.
const stream = (iter: AsyncGenerator<string>, signal: AbortSignal) =>
  new ReadableStream({
    async pull(c) {
      const { value, done } = await iter.next();
      done ? c.close() : c.enqueue(value);
    },

    cancel() {
      iter.return(undefined);
    },

    start(controller) {
      signal.addEventListener(
        "abort",
        () => {
          controller.close();
          iter.return(undefined);
        },
        { once: true },
      );
    },
  }).pipeThrough(new TextEncoderStream());

const timeSteps = [
  ["years", "year", 31104000000],
  ["months", "month", 2592000000],
  ["days", "day", 86400000],
  ["hours", "hour", 3600000],
  ["minutes", "minute", 60000],
  ["seconds", "second", 1000],
] as const;

const timeResult: [string, string][] = [[], [], [], [], [], []] as any;

const timeSince = (timestamp: number) => {
  let offset = Date.now() - timestamp,
    step: readonly [string, string, number],
    i = -1,
    value: number,
    multi: number,
    result: [string, string];

  while (++i < 6) {
    step = timeSteps[i]!;
    result = timeResult[i]!;
    multi = step[2];
    value = (offset / multi) | 0;
    offset -= value * multi;
    result[0] = (i > 3 && value < 10 ? "0" : "") + value;
    result[1] = step[+(value === 1) as 0 | 1];
  }

  return timeResult;
};

const segment = ([value, label]: [string, string]) =>
  "<span>" + value + "</span><span>" + label + "</span>";
