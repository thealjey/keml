const pages: Record<string, string> = {
  a: "<p>The A page content.</p>",
  b: "<p>The B page content.</p>",
  c: "<p>The C page content.</p>",
};

export default ({ headers, url }: Request) =>
  new Response(
    headers.get("X-Requested-With") === "XMLHttpRequest" ?
      (pages[parseParam(url)] ?? "404")
    : `<div>
  <a
    href="../a"
    on:click="pushStateA"
    navigate="pushStateA"
    navigate-method="pushState"
  >
    Push A
  </a> | <a
    href="../b"
    on:click="pushStateB"
    navigate="pushStateB"
    navigate-method="pushState"
  >
    Push B
  </a> | <a
    href="../c"
    on:click="pushStateC"
    navigate="pushStateC"
    navigate-method="pushState"
  >
    Push C
  </a>
</div>
<div class="mt2">
  <a
    href="../a"
    on:click="replaceStateA"
    navigate="replaceStateA"
    navigate-method="replaceState"
  >
    Replace A
  </a> | <a
    href="../b"
    on:click="replaceStateB"
    navigate="replaceStateB"
    navigate-method="replaceState"
  >
    Replace B
  </a> | <a
    href="../c"
    on:click="replaceStateC"
    navigate="replaceStateC"
    navigate-method="replaceState"
  >
    Replace C
  </a>
</div>
<div
  on:navigate="showHistoryPage"
  fetch="showHistoryPage"
  result="historyResult"
  render="historyResult"
>
  ${pages[parseParam(url)] ?? "404"}
</div>
`,
  );

const parseParam = (url: string) => /\/([^\/]+)\/$/.exec(url)?.[1] ?? "";
