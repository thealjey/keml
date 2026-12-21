const myFirstLocalResolver = () =>
  new Response(`
    Hello from the browser! 🎉
  `);

Object.assign(globalThis, { myFirstLocalResolver });
