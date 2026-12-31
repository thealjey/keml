export default ({ url }: Request) =>
  new Response(`<input
  type="text"
  class="input"
  name="counter"
  value="${+(new URL(url).searchParams.get("counter") ?? "") + 1}"
  readonly
  render="broadcastedIncrement"
  position="replaceWith"
/>`);
