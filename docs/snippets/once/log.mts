export default () =>
  new Response(`<li class="mt3">
  Log entry from: ${new Date().toLocaleString()}
</li>
`);
