export default ({ url }: Request) => {
  const value = new URL(url).searchParams.get("switch");

  return new Response(`<div
  render="keyResult"
  position="replaceWith"
>
  <button
    type="button"
    class="btn mb3"
    on:click="toggleKey"
    fetch="toggleKey"
    href="/render/key"
    name="switch"
    value="${value === "hide" ? "show" : "hide"}"
    result="keyResult"
  >
    ${value} notification
  </button>

  <div>
    ${
      value === "hide" ?
        `<div key="notification" class="info custom-block">
          <p class="custom-block-title custom-block-title-default">INFO</p>
          <p>Just passing by...</p>
        </div>`
      : ""
    }

    <div>
      <dl class="dl">
        <dt>Roses are</dt>
        <dd>red</dd>
        <dt>Violets are</dt>
        <dd>blue</dd>
        <dt>KEML is</dt>
        <dd>awesome</dd>
        <dt>And so are</dt>
        <dd>you</dd>
      </dl>
    </div>
  </div>
</div>
`);
};
