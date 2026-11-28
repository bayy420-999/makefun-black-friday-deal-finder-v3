// DealSift routing: hash routes, with the filter state shareable in the hash.
//   #/                                  the list, filters at their defaults
//   #/?q=dyson&cat=Vacuums&min=50      the list, filters applied
//   #/deal/<id>                         one deal
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, blankState, stateFromQuery, stateToQuery } from "./filters.js";
import { listHtml, statusText } from "./render-list.js";
import { detailHtml, missingHtml } from "./render-detail.js";

const app = document.getElementById("app");
const filtersBar = document.getElementById("filters");
const statusEl = document.getElementById("status");
const topCount = document.getElementById("top-count");

export let state = blankState();
let onStateChange = null;

export function setStateChangeListener(fn) {
  onStateChange = fn;
}

export function setState(next, { syncHash = true } = {}) {
  state = { ...blankState(), ...next };
  if (syncHash) {
    history.replaceState(null, "", `#/${stateToQuery(state)}`);
  }
  renderList();
  if (onStateChange) onStateChange(state);
}

export function renderList() {
  window.__shotReady = false;
  document.body.classList.remove("detail-view");
  document.title = "DealSift — Black Friday deals, every price checked Nov 28";
  const shown = applyFilters(deals, state);
  app.innerHTML = listHtml(shown);
  statusEl.innerHTML = statusText(shown.length, deals.length, state);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function renderDetail(id) {
  window.__shotReady = false;
  document.body.classList.add("detail-view");
  const found = deals.find((d) => d.id === id);
  document.title = `${found ? found.title : "Not found"} | DealSift`;
  app.innerHTML = found ? detailHtml(found, deals) : missingHtml();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

export function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query = ""] = raw.split("?");
  const dealMatch = path.match(/^deal\/([^/?]+)/);
  if (dealMatch) return { page: "detail", id: decodeURIComponent(dealMatch[1]) };
  return { page: "list", state: stateFromQuery(query) };
}

export function render() {
  const route = parseHash();
  if (route.page === "detail") {
    renderDetail(route.id);
  } else {
    state = route.state;
    if (onStateChange) onStateChange(state);
    renderList();
  }
}

topCount.textContent = `${deals.length} deals · checked Nov 28`;
window.addEventListener("hashchange", render);
