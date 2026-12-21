/**
 * After receiving a single request, this endpoint will return
 * four separate results: the first immediately, and the next
 * three spaced two seconds apart.
 *
 * In this example server, the timing is a bit contrived for
 * simplicity.
 * In the real world, these streamed fragments may be delayed
 * by database latency, a microservice response, a chatbot
 * generating messages, or any other timing-dependent behavior.
 */
async function* generate() {
  yield "<dt>Roses are</dt><dd>red</dd>";
  yield "<!-- KEML -->";
  await sleep(2000);
  yield "<dt>Violets are</dt><dd>blue</dd>";
  yield "<!-- KEML -->";
  await sleep(2000);
  yield "<dt>KEML is</dt><dd>awesome</dd>";
  yield "<!-- KEML -->";
  await sleep(2000);
  yield "<dt>And so are</dt><dd>you!</dd>";
}

export default () => new Response(stream(generate()));

const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

// Boo to Chrome for not supporting ReadableStream.from
// Shame on you guys. You better straighten out soon.
const stream = (iter: AsyncGenerator<string>) =>
  new ReadableStream({
    async pull(c) {
      const { value, done } = await iter.next();
      done ? c.close() : c.enqueue(value);
    },
  }).pipeThrough(new TextEncoderStream());
