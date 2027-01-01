const pages: Record<string, string> = {
  a: "<p>The A page content.</p>",
  b: "<p>The B page content.</p>",
  c: "<p>The C page content.</p>",
};

const namePattern = new URLPattern({ pathname: "/navigate/history/:name/" });

export default ({ headers, url }: Request) => {
  const name = namePattern.exec(url)?.pathname.groups["name"] ?? "";
  const page = pages[name];

  if (page == null) {
    return new Response(null, { status: 404 });
  }

  if (headers.get("X-Requested-With") === "XMLHttpRequest") {
    return new Response(page);
  }

  return new Response(`<div>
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
  ${page}
</div>`);
};
