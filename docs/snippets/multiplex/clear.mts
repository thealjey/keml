const loadDelayedList = () =>
  new Response(
    '<dl class="dl" position="append" render="delayedResponse"></dl>',
  );

Object.assign(globalThis, { loadDelayedList });
