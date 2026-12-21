export default async (req: Request) => {
  const data = await req.formData();

  return new Response(`<small class="VPBadge info mt3">
  Received
</small>

<p>
  No HTML forms were harmed in the creation of this demo ;)
</p>

<dl class="dl">
  <dt>Hello:</dt>
  <dd>${data.get("name")}</dd>
</dl>
`);
};
