// DealSift list rendering: the compact rows. Every row carries all seven fields the
// brief asks for — product, store, sale price, usual price, discount, store link and
// check time — plus the deal verdict, in two tight lines.

import { checkedShort, escapeHtml, pctText, saved, usd, VERDICT_LABELS } from "./format.js";

export function rowHtml(d) {
  return `<article class="deal-row">
  <span class="off-badge">${pctText(d)}</span>
  <div class="deal-main">
    <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escapeHtml(d.title)}</a></h2>
    <p class="deal-meta"><span class="store-name">${escapeHtml(d.store)}</span> · ${escapeHtml(d.category)} · <span class="verdict verdict-${d.verdict}">${VERDICT_LABELS[d.verdict]}</span> · Checked ${checkedShort(d.checked)} · <a class="store-link" href="${escapeHtml(d.url)}" target="_blank" rel="noopener">View ↗</a></p>
  </div>
  <div class="deal-price"><strong>${usd(d.price)}</strong><s>${usd(d.was)}</s><span class="save">Save ${usd(saved(d))}</span></div>
</article>`;
}

export function listHtml(shown) {
  if (shown.length === 0) {
    return `<div class="empty-state"><h2>No deals match</h2><p>Try a different search or clear a filter.</p><button class="clear-btn" data-clear>Clear all filters</button></div>`;
  }
  return `<div class="deal-list">${shown.map(rowHtml).join("")}</div>`;
}

export function statusText(shownCount, total, state) {
  const bits = [`Showing <strong>${shownCount} of ${total} deals</strong>`];
  if (state.q) bits.push(`matching “${escapeHtml(state.q)}”`);
  if (state.cat) bits.push(`in ${escapeHtml(state.cat)}`);
  if (state.store) bits.push(`at ${escapeHtml(state.store)}`);
  if (state.min > 0) bits.push(`${state.min}% off or more`);
  const sortName = { discount: "most % off", save: "most $ saved", "price-asc": "lowest price", "price-desc": "highest price" }[state.sort];
  bits.push(`sorted by ${sortName}`);
  return `${bits.join(" · ")} · all prices checked Nov 28, 09:56–09:57 UTC`;
}
