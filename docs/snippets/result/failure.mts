export default () =>
  new Response(
    `<small class="VPBadge info mt3">
  Oh, no!
</small>

<p>An error has occurred 🤷</p>
`,
    { status: 500 },
  );
