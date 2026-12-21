const gridCleanup = ({ url }: Request) => {
  const params = new URL(url).searchParams;
  const offset = +params.get("offset")!;
  const height = +params.get("height")!;

  return new Response(`<div
  style="height: ${height}px;"
  on:reveal="loadGrid_${offset} cancelClearGrid_${offset}"
  on:conceal="cancelLoadGrid_${offset}"
  fetch="loadGrid_${offset}"
  debounce="200"
  cancel="cancelLoadGrid_${offset}"
  src="/recipe/virtualization/leaves?offset=${offset}&height=${height}"
  result="gridLeaves_${offset}"
  render="gridLeaves_${offset}"
  position="replaceWith"
></div>`);
};

Object.assign(globalThis, { gridCleanup });
