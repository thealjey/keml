export default ({ url }: Request) =>
  new Response(`<small class="VPBadge info mt3">
  Shortcut triggered
</small>

<p>You just used your first hotkey with KEML!</p>

<dl class="dl">
  <dt>Your message:</dt>
  <dd>${new URL(url).searchParams.get("message")}</dd>
</dl>
`);
