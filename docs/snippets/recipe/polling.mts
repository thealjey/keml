const colors = [
  "red",
  "orange",
  "gold",
  "yellow",
  "purple",
  "pink",
  "green",
  "navy",
  "blue",
];

export default () =>
  new Response(`<div
  class="w3 h3 bg-${colors[(Math.random() * colors.length) | 0]}"
  on:discover="startPolling"
  fetch="startPolling"
  debounce="5000"
  get="/recipe/polling"
  on:result="startPolling"
  result="pollingResult"
  render="pollingResult"
  position="replaceWith"
></div>`);
