export default ({ url }: Request) => {
  // available rendering area reported by the client
  const width = +(new URL(url).searchParams.get("chartWidth") ?? "") | 0;
  const height = 500;

  // sample down to at most one data point per available pixel
  // this is going to look identical in the UI, but is no longer absurd
  const data = sampleSeries(series, width);

  // prepare svg compatible values
  const chart = generateChart(series, data, width, height);

  return new Response(`<svg
  class="chart"
  height="${height}"
  ref:width="referenceChartWidth"
  measure="devicePixelContentBoxSize"
  render="referenceChart"
  position="replaceWith"
  viewBox="0 0 ${width} ${height}"
>
  <path ${chart.path} />

  <line ${chart.xAxis} />
  <line ${chart.yAxis} />

  ${printTicks(chart.xTicks)}
  ${printTicks(chart.yTicks)}
</svg>`);
};

const printTicks = (
  ticks: { line: string; text: string; label: string | number }[],
) =>
  ticks
    .map(
      ({ text, label, line }) =>
        `<text ${text}>${label}</text><line ${line} />`,
    )
    .join("");

/**
 * Make an array of numbers the size of n.
 * Don't worry about the math, it is not important.
 */
const generateSeries = (n: number): number[] => {
  const p = Array.from({ length: 10 }, () => (Math.random() * 100) | 0);
  const result = new Array<number>(n);

  const get = (i: number) => {
    if (i < 0) {
      return p[0]! + (p[0]! - p[1]!);
    }
    if (i >= p.length) {
      const n = p.length;
      return p[n - 1]! + (p[n - 1]! - p[n - 2]!);
    }
    return p[i]!;
  };

  for (let i = 0; i < n; ++i) {
    const t = (i / (n - 1)) * (p.length - 1);
    const i0 = Math.floor(t);
    const t0 = t - i0;

    const p0 = get(i0 - 1);
    const p1 = get(i0);
    const p2 = get(i0 + 1);
    const p3 = get(i0 + 2);

    const v =
      0.5 *
      (2 * p1 +
        (-p0 + p2) * t0 +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * t0 * t0 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * t0 * t0 * t0);

    result[i] = v;
  }

  return result;
};

/**
 * Pick values at regular intervals to shrink the array such that it
 * does not exceed the width.
 * If you think that this is lossy, you're right.
 * But it's no more lossy than what the browser would have had to do
 * when rendering the full dataset at this resolution.
 */
const sampleSeries = (series: number[], width: number): number[] => {
  width |= 0;
  if (width < 1) {
    return [];
  }

  const n = series.length;

  if (width === 1) {
    return [series[(n / 2) | 0]!];
  }

  if (width > n) {
    return series;
  }

  const result = new Array(width);

  for (let x = 0, t; x < width; ++x) {
    t = x / (width - 1);
    result[x] = series[Math.round(t * (n - 1))];
  }

  return result;
};

const toFixed = (input: number, fractionDigits = 2) =>
  parseFloat(input.toFixed(fractionDigits));

const joinAttrs = ([key, val]: [string, string]) => key + "=" + '"' + val + '"';

const printAttrs = (obj: object) =>
  Object.entries(obj).map(joinAttrs).join(" ");

/**
 * Turn our numbers into a more convenient representation for SVG generation.
 */
const generateChart = (
  series: number[],
  data: number[],
  width: number,
  height: number,
) => {
  const n = data.length;

  return {
    path: printAttrs({
      d: data
        .reduce(
          (acc, val, i) => (
            (acc[i] =
              `${i ? "L" : "M"} ${toFixed((i / (n - 1)) * width)} ${toFixed(height - (val / 100) * height)}`),
            acc
          ),
          new Array<string>(n),
        )
        .join(" "),
    }),
    xTicks: Array.from({ length: 11 }, (_, i) => {
      const index = toFixed(i / 10);
      const y = toFixed(index * width - 1);

      const text = printAttrs(
        i ?
          { x: 10 - height, y: y + (i < 10 ? 4 : 0), transform: "rotate(-90)" }
        : { x: y + 10, y: height - 10 },
      );

      return {
        line: printAttrs({ x1: y, y1: height, x2: y, y2: height - 6 }),
        text,
        label: (index * series.length).toLocaleString(),
      };
    }),
    yTicks: Array.from({ length: 6 }, (_, i) => {
      const value = i / 5;
      const y = toFixed(height - value * height + 1);

      return {
        line: printAttrs({ x1: 0, y1: y, x2: 6, y2: y }),
        text: printAttrs({ x: 10, y: y + (!i || i > 4 ? 10 : 4) }),
        label: toFixed(value * 100),
      };
    }),
    xAxis: printAttrs({ x1: 0, y1: 0, x2: 0, y2: height }),
    yAxis: printAttrs({ x1: 0, y1: height, x2: width, y2: height }),
  };
};

/**
 * Obtain an intentionally absurd number of data points.
 * This will be an array with ten million numbers!
 */
const series = generateSeries(10_000_000);
