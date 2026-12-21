let times = 0;

export default () =>
  new Response(`Saved for the
<code class="dib mt2">${++times}</code>${suffix(times)} time
on <code>${new Date().toLocaleString()}</code>.
`);

const suffix = (value: number) => {
  const str = value + "";
  let len = str.length;
  const last = str[--len];

  if (str[--len] !== "1")
    switch (last) {
      case "1":
        return "st";
      case "2":
        return "nd";
      case "3":
        return "rd";
    }

  return "th";
};
