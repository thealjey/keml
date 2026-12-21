const total = 300_000;

export default () =>
  new Response(
    Array.from({ length: Math.ceil(total / 100) }, (_, offset) => {
      const height = Math.min(100, total - offset * 100) * 50;

      return `<div style="height: ${height}px;"
  on:reveal="loadGrid_${offset} cancelClearGrid_${offset}"
  on:conceal="cancelLoadGrid_${offset}"
  fetch="loadGrid_${offset}"
  debounce="200"
  cancel="cancelLoadGrid_${offset}"
  src="/recipe/virtualization/leaves?offset=${offset}&height=${height}"
  result="gridLeaves_${offset}"
  render="gridLeaves_${offset}"
  position="replaceWith"></div>`;
    }).join(""),
  );
