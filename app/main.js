// DealSift bootstrap: build the store options and category chips from the data, wire the
// controls to the filter state, and render the first page.

import { deals } from "./data.js";
import { categoriesOf, storesOf } from "./filters.js";
import { render, setState, setStateChangeListener, state } from "./router.js";

const qInput = document.getElementById("q");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("minoff");
const sortSelect = document.getElementById("sort");
const chipsEl = document.getElementById("chips");

for (const s of storesOf(deals)) {
  const opt = document.createElement("option");
  opt.value = s.name;
  opt.textContent = `${s.name} (${s.count})`;
  storeSelect.appendChild(opt);
}

function buildChips(activeCat) {
  chipsEl.innerHTML = "";
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip";
  all.textContent = `All (${deals.length})`;
  all.setAttribute("aria-pressed", activeCat === "" ? "true" : "false");
  all.addEventListener("click", () => setState({ ...state, cat: "" }));
  chipsEl.appendChild(all);
  for (const c of categoriesOf(deals)) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = `${c.name} (${c.count})`;
    chip.setAttribute("aria-pressed", activeCat === c.name ? "true" : "false");
    chip.addEventListener("click", () => setState({ ...state, cat: c.name }));
    chipsEl.appendChild(chip);
  }
}

function syncControls(s) {
  qInput.value = s.q;
  storeSelect.value = s.store;
  minSelect.value = String(s.min);
  sortSelect.value = s.sort;
  buildChips(s.cat);
}

setStateChangeListener(syncControls);

qInput.addEventListener("input", () => setState({ ...state, q: qInput.value }));
storeSelect.addEventListener("change", () => setState({ ...state, store: storeSelect.value }));
minSelect.addEventListener("change", () => setState({ ...state, min: Number(minSelect.value) }));
sortSelect.addEventListener("change", () => setState({ ...state, sort: sortSelect.value }));

document.getElementById("app").addEventListener("click", (e) => {
  const clear = e.target.closest("[data-clear]");
  if (clear) setState({ q: "", cat: "", store: "", min: 0, sort: "discount" });
});

syncControls(state);
render();
