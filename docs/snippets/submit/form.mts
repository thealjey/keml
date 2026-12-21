export default async (req: Request) => {
  const data = await req.formData();

  return new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>
  Form submissions might not be exciting,
  but where would the web be without them?
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>${data.get("name")}</dd>
  <dt>Form and br say:</dt>
  <dd>${data.get("form")} ${data.get("br")}</dd>
</dl>
`);
};
