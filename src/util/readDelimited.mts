const decodeOptions: TextDecodeOptions = { stream: true };

/**
 * Reads a response body as a stream of delimited messages.
 *
 * Each yielded array contains the complete messages available in the latest
 * chunk. Any incomplete message is retained until its delimiter arrives.
 * The remaining text is yielded when the stream ends, even if it has no
 * trailing delimiter.
 *
 * Produces no messages when the response has no body or a falsy status.
 */
export async function* readDelimited(
  { status, body }: Response,
  delimiter: RegExp,
) {
  if (body && status) {
    const decoder = new TextDecoder();
    let responseText = "";
    let messages: string[];

    for await (const chunk of body) {
      responseText += decoder.decode(chunk, decodeOptions);
      messages = responseText.split(delimiter);
      responseText = messages.pop()!;
      yield messages;
    }

    yield [responseText + decoder.decode()];
  }
}
