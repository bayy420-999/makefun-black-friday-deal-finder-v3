// DealSift deal page: price hero, verdict with its evidence, the facts, the note, the
// store link, and more deals from the same category.

import { checkedShort, escapeHtml, pctOff, pctText, saved, usd, VERDICT_EXPLAIN, VERDICT_LABELS } from "./format.js";
import { rowHtml } from "./render-list.js";

function noteBox(d) {
  if (!d.note) return "";
  const caution = d.note.includes("CAUTION:");
  const body = d.note.replace("CAUTION:", "").replace(/\s+/g, " ").trim();
  return `<div class="note-box${caution ? " caution" : ""}"><strong>${caution ? "Worth knowing" : "Note"}</strong>${escapeHtml(body)}</div>`;
}

export function detailHtml(d, siblings) {
  const more = siblings
    .filter((x) => x.id !== d.id && x.category === d.category)
    .sort((a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a))
    .slice(0, 4);
  return `<div class="deal-page">
  <a class="back-link" href="#/">&larr; All deals</a>
  <h1>${escapeHtml(d.title)}</h1>
  <p class="sub">${escapeHtml(d.brand)} · ${escapeHtml(d.category)} · ${escapeHtml(d.store)}</p>
  <div class="price-hero">
    <span class="now">${usd(d.price)}</span>
    <span class="was">usually <s>${usd(d.was)}</s></span>
    <span class="off-big">${pctText(d)} off</span>
    <span class="save-big">You save ${usd(saved(d))} (${pctText(d)} off the usual price)</span>
  </div>
  <div class="verdict-card">
    <span class="verdict verdict-${d.verdict}">${VERDICT_LABELS[d.verdict]}</span>
    <p><strong>${VERDICT_EXPLAIN[d.verdict]}.</strong> ${escapeHtml(d.evidence)}</p>
  </div>
  <dl class="facts">
    <dt>Store</dt><dd><a href="${escapeHtml(d.url)}" target="_blank" rel="noopener">${escapeHtml(d.store)}</a></dd>
    <dt>Category</dt><dd>${escapeHtml(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${pctText(d)} off — save ${usd(saved(d))}</dd>
    <dt>Price checked</dt><dd>${checkedShort(d.checked)} (Nov 28, 2026, UTC)</dd>
    <dt>Read on</dt><dd>The store's own product page</dd>
  </dl>
  ${noteBox(d)}
  <a class="store-cta" href="${escapeHtml(d.url)}" target="_blank" rel="noopener">View at ${escapeHtml(d.store)} ↗</a>
  ${more.length ? `<h2 class="more-head">More ${escapeHtml(d.category)} deals</h2><div class="more-list">${more.map(rowHtml).join("")}</div>` : ""}
</div>`;
}

export function missingHtml() {
  return `<div class="missing"><h1>Deal not found</h1><p>There is no deal at this address.</p><p><a href="#/">See all deals</a></p></div>`;
}
