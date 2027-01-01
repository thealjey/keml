const pages: Record<string, string> = {
  a: '<div class="h-100 bg-purple"></div>',
  b: '<div class="h-100 bg-navy"></div>',
  c: '<div class="h-100 bg-blue"></div>',
};

const namePattern = new URLPattern({ pathname: "/render/:name/" });

export default ({ headers, url }: Request) => {
  const name = namePattern.exec(url)?.pathname.groups["name"] ?? "";
  const page = pages[name];

  if (page == null) {
    return new Response(null, { status: 404 });
  }

  if (headers.get("X-Requested-With") === "XMLHttpRequest") {
    return new Response(page);
  }

  return new Response(`<p>
  This example uses
  <a href="https://animate.style/" target="_blank">Animate.css</a>
  for the transition animations.
</p>

<a
  href="../a"
  on:click="transitionA"
  navigate="transitionA"
  navigate-method="pushState"
>
  Page A
</a> | <a
  href="../b"
  on:click="transitionB"
  navigate="transitionB"
  navigate-method="pushState"
>
  Page B
</a> | <a
  href="../c"
  on:click="transitionC"
  navigate="transitionC"
  navigate-method="pushState"
>
  Page C
</a>

<div
  class="h5 mt3 transition-example"
  on:navigate="showTransitionPage"
  fetch="showTransitionPage"
  result="transitionResult"
  render="transitionResult"
  transition
>
  ${page}
</div>`);
};
