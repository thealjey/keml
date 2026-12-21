const timeoutFallback = () =>
  new Response(`
    But, couldn't wait for it to load
    and settled for this instead.
  `);

Object.assign(globalThis, { timeoutFallback });
