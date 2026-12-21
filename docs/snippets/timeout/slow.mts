const sleep = (delay: number) =>
  new Promise(resolve => setTimeout(resolve, delay));

export default async () => {
  await sleep(2000);

  return new Response("We wanted this.");
};
