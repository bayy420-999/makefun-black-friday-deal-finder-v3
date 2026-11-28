// DealSift formatting: money, discounts, check times, verdict labels. Every price on the
// site is computed from the deal's sale and usual prices, so the figures always add up.

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  "$" +
  Number(n).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });

export const pctOff = (d) => Math.round((1 - d.price / d.was) * 1000) / 10;

export const pctText = (d) => {
  const p = pctOff(d);
  return (Number.isInteger(p) ? String(p) : p.toFixed(1)) + "%";
};

export const saved = (d) => d.was - d.price;

// "Nov 28, 09:56 UTC" — short, honest, and exactly what the check timestamp says.
export const checkedShort = (iso) => {
  const t = new Date(iso);
  const hh = String(t.getUTCHours()).padStart(2, "0");
  const mm = String(t.getUTCMinutes()).padStart(2, "0");
  return `Nov ${t.getUTCDate()}, ${hh}:${mm} UTC`;
};

export const VERDICT_LABELS = {
  newlow: "NEW LOW",
  strong: "STRONG PRICE",
  solid: "SOLID DEAL",
  modest: "MODEST CUT",
};

export const VERDICT_EXPLAIN = {
  newlow: "Lowest price on record",
  strong: "Big genuine cut off the store's own usual price",
  solid: "Real discount, not a standout",
  modest: "Small cut — the saving is the story, not the percentage",
};
