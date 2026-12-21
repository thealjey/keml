export default ({ headers }: Request) =>
  new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>Just don't tell anyone 😀</p>

<dl class="dl">
  <dt>Secret identity:</dt>
  <dd>${headers.get("batman")}</dd>
</dl>
`);
