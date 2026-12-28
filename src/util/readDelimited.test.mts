import { describe, expect, it } from "vitest";
import { readDelimited } from "./readDelimited.mts";

const encode = (text: string) => new TextEncoder().encode(text);

async function collect(response: Response, delimiter: RegExp) {
  const batches: string[][] = [];

  for await (const messages of readDelimited(response, delimiter)) {
    batches.push(messages);
  }

  return batches;
}

describe("readDelimited", () => {
  it("yields complete messages separated by the delimiter", async () => {
    const response = new Response("one|two|three", { status: 200 });

    expect(await collect(response, /\|/)).toEqual([["one", "two"], ["three"]]);
  });

  it("retains incomplete messages between chunks", async () => {
    const response = new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(encode("first|sec"));
          controller.enqueue(encode("ond|third"));
          controller.close();
        },
      }),
      { status: 200 },
    );

    expect(await collect(response, /\|/)).toEqual([
      ["first"],
      ["second"],
      ["third"],
    ]);
  });

  it("yields an empty batch when a chunk contains no delimiter", async () => {
    const response = new Response("incomplete", { status: 200 });

    expect(await collect(response, /\|/)).toEqual([[], ["incomplete"]]);
  });

  it("yields the remaining text when the stream ends without a trailing delimiter", async () => {
    const response = new Response("one|two", { status: 200 });

    expect(await collect(response, /\|/)).toEqual([["one"], ["two"]]);
  });

  it("does not recognize a delimiter split across chunks", async () => {
    const response = new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(encode("one<"));
          controller.enqueue(encode("--end"));
          controller.enqueue(encode("-->two"));
          controller.close();
        },
      }),
      { status: 200 },
    );

    expect(await collect(response, /<!--end-->/)).toEqual([
      [],
      [],
      [],
      ["one<--end-->two"],
    ]);
  });

  it("yields no messages when the response has no body", async () => {
    expect(await collect(new Response(null, { status: 200 }), /\|/)).toEqual(
      [],
    );
  });

  it("yields no messages when the response status is falsy", async () => {
    const response = {
      status: 0,
      body: new ReadableStream({
        start(controller) {
          controller.enqueue(encode("message"));
          controller.close();
        },
      }),
    } as Response;

    expect(await collect(response, /\|/)).toEqual([]);
  });
});
