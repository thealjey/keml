export default ({ url }: Request) =>
  new Response(`<small class="VPBadge info mt3">
  Not much 🤷
</small>

<dl class="dl">
  <dt>Message:</dt>
  <dd>${new URL(url).searchParams.get("message")}</dd>
</dl>
`);
