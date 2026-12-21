const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

let reqNum = 0;

export default async () => {
  const i = ++reqNum;
  let delay = (Math.random() * 10000 + 1000) | 0;

  await sleep(delay);

  return new Response(`<dt>Request #${i}</dt>
<dd>Took ${delay}ms</dd>
`);
};
