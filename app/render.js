// Rendering: turns a filtered, sorted deal list into DOM. All text comes
// from the deal data; prices and discounts are formatted here so the card
// always shows numbers that match the underlying data.

import { VERDICTS } from "./data.js";
import { discountPct, savedAmount } from "./filters.js";

export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function verdictLabel(verdict) {
  return VERDICTS[verdict] ? VERDICTS[verdict].label : verdict;
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return (
    `<article class="card verdict-${esc(deal.verdict)}" data-id="${esc(deal.id)}">` +
    `<div class="card-top"><span class="store">${esc(deal.store)}</span>` +
    `<span class="verdict">${verdictLabel(deal.verdict)}</span></div>` +
    `<h3>${esc(deal.title)}</h3>` +
    `<p class="category">${esc(deal.category)}</p>` +
    `<p class="prices"><span class="price">${money(deal.price)}</span>` +
    `<span class="was">${money(deal.was)}</span>` +
    `<span class="pct">-${pct}%</span></p>` +
    `<p class="saved">You save ${money(saved)}</p>` +
    `<p class="note">${esc(deal.note)}</p>` +
    `<p class="meta">Checked ${esc("27 Nov 2026, 17:05 WIB")}<br>` +
    `<span class="source">Source: ${esc(deal.source)}</span></p>` +
    `<a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} &rarr;</a>` +
    `</article>`
  );
}

export function renderGrid(container, deals) {
  if (deals.length === 0) {
    container.innerHTML =
      `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount filter.</p>`;
    return;
  }
  container.innerHTML = deals.map(dealCard).join("");
}

export function renderSummary(container, summary) {
  const bestLine = summary.best
    ? `${summary.best.title} at ${money(summary.best.price)} (${discountPct(summary.best)}% off)`
    : "—";
  container.innerHTML =
    `<span><strong>${summary.count}</strong> deals checked</span>` +
    `<span><strong>${summary.newLows}</strong> new lows</span>` +
    `<span>Average discount <strong>${summary.avgDiscount}%</strong></span>` +
    `<span>Biggest cut: <strong>${esc(bestLine)}</strong></span>`;
}
