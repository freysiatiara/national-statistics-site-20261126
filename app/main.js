// NusaData bootstrap — renders the current hash route and re-renders on
// every hash change, so each nav link opens its page.
import { render } from "./views.js";

window.addEventListener("hashchange", render);
render();
