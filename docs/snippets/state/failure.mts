export default ({ url }: Request) => {
  const value = new URL(url).searchParams.get("switch");

  return new Response(
    `<button
  class="btn mr3"
  on:click="sendIfFailure"
  fetch="sendIfFailure"
  href="/state/failure"
  name="switch"
  value="${value === "failure" ? "success" : "failure"}"
  result="ifFailureResult"
  render="ifFailureResult"
  position="replaceWith"
  if:failure="isFailure"
>
  get ${value}
</button>`,
    { status: value === "failure" ? 200 : 500 },
  );
};
