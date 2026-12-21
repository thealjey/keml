export default ({ url }: Request) =>
  new Response(`<input
  class="input mt3"
  type="text"
  readonly
  name="count"
  value="${+(new URL(url).searchParams.get("count") ?? "") + 1}"
  fetch="incrementCancel"
  debounce="2000"
  src="/increment/input"
  result="incCancelResult"
  render="incCancelResult"
  position="replaceWith"
  cancel="cancelIncrement"
/>`);
