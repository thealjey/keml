export default ({ url }: Request) =>
  new Response(`<small class="VPBadge info mt3">
  Complete
</small>

<p>Imagine that this value was hard to compute!</p>

<dl class="dl">
  <dt>You said:</dt>
  <dd>${new URL(url).searchParams.get("message")}</dd>
  <dt>Answer:</dt>
  <dd>42</dd>
</dl>
`);
