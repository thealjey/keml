import { bootstrap } from "./runtime/bootstrap.mts";

const marker = Symbol.for("KEML");

if (!window[marker]) {
  window[marker] = true;
  document.readyState === "loading" ?
    document.addEventListener("DOMContentLoaded", bootstrap, true)
  : bootstrap();
}
