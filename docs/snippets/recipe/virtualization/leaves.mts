export default ({ url }: Request) => {
  const params = new URL(url).searchParams;
  const offset = +params.get("offset")!;
  const height = +params.get("height")!;
  const index = offset * 100;

  return new Response(`<div
  style="height: ${height}px;"
  on:reveal="cancelClearGrid_${offset}"
  on:conceal="clearGrid_${offset} cancelLoadGrid_${offset}"
  fetch="clearGrid_${offset}"
  debounce="1000"
  cancel="cancelClearGrid_${offset}"
  src="javascript:gridCleanup?offset=${offset}&height=${height}"
  result="gridLeaves_${offset}"
  render="gridLeaves_${offset}"
  position="replaceWith"
>${Array.from({ length: Math.min(100, total - index) }, (_, i) => {
    const { num, temperature, label } = table[index + i]!;

    return `<div class="grid-row">
      <div>${num}</div>
      <div>${label}</div>
      <div>${temperature}</div>
    </div>`;
  }).join("")}</div>`);
};

const tempLabels = [
  "Deep Freezing",
  "Freezing",
  "Cold",
  "Cool",
  "Mild Moderate",
  "Moderate",
  "Warm",
  "Hot",
  "Very Hot",
  "Scorching",
];

const total = 300_000;

const table = Array.from({ length: total }, (_, i) => ({
  num: i + 1,
  temperature: (i = Math.random() * 100).toFixed(2),
  label: tempLabels[Math.max(0, ((i - 1) / 10) | 0)],
}));
