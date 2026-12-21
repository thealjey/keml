export default ({ url, method }: Request) =>
  new Response(`<small class="VPBadge info mt3">
  Request received
</small>

<dl class="dl">
  <dt>Endpoint:</dt>
  <dd>${new URL(url).pathname}</dd>
  <dt>Method:</dt>
  <dd>${method}</dd>
</dl>
`);
