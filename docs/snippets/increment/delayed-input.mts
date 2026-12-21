const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

export default async ({ url }: Request) => {
  await sleep(2000);

  return new Response(`<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="${+(new URL(url).searchParams.get("count") ?? "") + 1}"
  fetch="incrementAbort"
  src="/increment/delayed-input"
  result="incAbortResult"
  render="incAbortResult"
  position="replaceWith"
  abort="abortIncrement"
  if:loading="loadingAbort"
/>`);
};
