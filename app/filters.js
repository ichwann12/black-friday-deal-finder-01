// Search, filter and sort logic for the deal board. Pure functions over the
// deal list: no DOM here, so the same rules drive the page and any test.

import { VERDICTS } from "./data.js";

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function matchesQuery(deal, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [deal.title, deal.store, deal.category, deal.note, deal.source]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function applyFilters(deals, state) {
  return deals.filter((deal) => {
    if (!matchesQuery(deal, state.query)) return false;
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.minDiscount === 30 && discountPct(deal) < 30) return false;
    if (state.minDiscount === 50 && discountPct(deal) < 50) return false;
    if (state.verdict !== "all" && deal.verdict !== state.verdict) return false;
    return true;
  });
}

const SORTS = {
  "best-first": (a, b) =>
    VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank ||
    discountPct(b) - discountPct(a) ||
    savedAmount(b) - savedAmount(a),
  "biggest-discount": (a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a),
  "lowest-price": (a, b) => a.price - b.price,
  "biggest-saving": (a, b) => savedAmount(b) - savedAmount(a),
};

export function sortDeals(deals, sortKey) {
  const compare = SORTS[sortKey] || SORTS["best-first"];
  return [...deals].sort(compare);
}

export function summarize(deals) {
  const count = deals.length;
  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  const avgDiscount =
    count === 0 ? 0 : Math.round(deals.reduce((sum, d) => sum + discountPct(d), 0) / count);
  const best = deals.reduce(
    (top, d) => (discountPct(d) > discountPct(top) ? d : top),
    deals[0] || null,
  );
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  return { count, totalSaved, avgDiscount, best, newLows };
}
