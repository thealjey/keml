const list = ["There", "are", "seven", "items", "in", "the", "list."];

export default () =>
  new Response(`<span id="count">${list.length}</span>

<ol id="list">
  ${list.map(item => `<li>${item}</li>`).join("")}
</ol>
`);
