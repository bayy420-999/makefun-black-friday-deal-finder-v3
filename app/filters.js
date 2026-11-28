// DealSift filtering and sorting: one pure function the search box, the chips, the
// selects and the shareable hash state all go through, so every path shows the same list.

import { pctOff, saved } from "./format.js";

export function blankState() {
  return { q: "", cat: "", store: "", min: 0, sort: "discount" };
}

export function categoriesOf(deals) {
  const counts = new Map();
  for (const d of deals) counts.set(d.category, (counts.get(d.category) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));
}

export function storesOf(deals) {
  const counts = new Map();
  for (const d of deals) counts.set(d.store, (counts.get(d.store) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));
}

function sortDeals(list, sort) {
  const byDiscount = (a, b) =>
    pctOff(b) - pctOff(a) || saved(b) - saved(a) || a.title.localeCompare(b.title);
  const bySave = (a, b) =>
    saved(b) - saved(a) || pctOff(b) - pctOff(a) || a.title.localeCompare(b.title);
  const byPriceAsc = (a, b) => a.price - b.price || byDiscount(a, b);
  const byPriceDesc = (a, b) => b.price - a.price || byDiscount(a, b);
  const key = { discount: byDiscount, save: bySave, "price-asc": byPriceAsc, "price-desc": byPriceDesc }[sort] ?? byDiscount;
  return [...list].sort(key);
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const kept = deals.filter((d) => {
    if (q && !`${d.title} ${d.brand} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.min > 0 && pctOff(d) < state.min) return false;
    return true;
  });
  return sortDeals(kept, state.sort);
}

export function stateToQuery(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat) p.set("cat", state.cat);
  if (state.store) p.set("store", state.store);
  if (state.min > 0) p.set("min", String(state.min));
  if (state.sort !== "discount") p.set("sort", state.sort);
  const s = p.toString();
  return s ? `?${s}` : "";
}

export function stateFromQuery(query) {
  const state = blankState();
  const p = new URLSearchParams(query);
  state.q = p.get("q") ?? "";
  state.cat = p.get("cat") ?? "";
  state.store = p.get("store") ?? "";
  state.min = Number(p.get("min") ?? 0) || 0;
  const sort = p.get("sort") ?? "discount";
  state.sort = ["discount", "save", "price-asc", "price-desc"].includes(sort) ? sort : "discount";
  return state;
}
