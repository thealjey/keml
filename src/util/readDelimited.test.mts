import { describe, expect, it } from "vitest";
import { readDelimited } from "./readDelimited.mts";

const encoder = new TextEncoder();

const response = (...chunks: Uint8Array[]) =>
  new Response(
    new ReadableStream({
      start(controller) {
        chunks.forEach(chunk => controller.enqueue(chunk));
        controller.close();
      },
    }),
  );

const collect = async (res: Response, delimiter: RegExp) => {
  const result: string[][] = [];
  for await (const messages of readDelimited(res, delimiter))
    result.push(messages);
  return result;
};

describe("readDelimited", () => {
  it("splits messages across chunks", async () => {
    expect(
      await collect(
        response(encoder.encode("one|tw"), encoder.encode("o|three")),
        /\|/,
      ),
    ).toEqual([["one"], ["two"], ["three"]]);
  });

  it("yields empty arrays when no delimiter is found", async () => {
    expect(
      await collect(
        response(encoder.encode("one"), encoder.encode("two")),
        /\|/,
      ),
    ).toEqual([[], [], ["onetwo"]]);
  });

  it("yields an empty final message after a trailing delimiter", async () => {
    expect(await collect(response(encoder.encode("one|")), /\|/)).toEqual([
      ["one"],
      [""],
    ]);
  });

  it("decodes multibyte characters split across chunks", async () => {
    const bytes = encoder.encode("€");

    expect(
      await collect(response(bytes.slice(0, 1), bytes.slice(1)), /\|/),
    ).toEqual([[], [], ["€"]]);
  });

  it("yields nothing when the response has no body", async () => {
    expect(await collect(new Response(null), /\|/)).toEqual([]);
  });

  it("yields nothing when the response status is falsy", async () => {
    const res = { status: 0, body: new ReadableStream() } as Response;

    expect(await collect(res, /\|/)).toEqual([]);
  });
});
