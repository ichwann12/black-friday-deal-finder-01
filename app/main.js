// Wiring: reads the controls, filters and sorts the deals, renders the
// board. The board starts sorted best-first so the strongest verified
// deals are what a shopper sees first.

import { CHECKED_LABEL, deals } from "./data.js";
import { applyFilters, sortDeals, summarize } from "./filters.js";
import { renderGrid, renderSummary } from "./render.js";

const state = {
  query: "",
  category: "all",
  store: "all",
  minDiscount: 0,
  verdict: "all",
  sort: "best-first",
};

const grid = document.getElementById("grid");
const summaryBar = document.getElementById("summary");
const countLine = document.getElementById("count-line");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const verdictSelect = document.getElementById("verdict");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset");

function fillOptions(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillOptions(categorySelect, [...new Set(deals.map((d) => d.category))].sort());
fillOptions(storeSelect, [...new Set(deals.map((d) => d.store))].sort());

function refresh() {
  const filtered = applyFilters(deals, state);
  const sorted = sortDeals(filtered, state.sort);
  renderGrid(grid, sorted);
  renderSummary(summaryBar, summarize(deals));
  countLine.textContent =
    sorted.length === deals.length
      ? `Showing all ${deals.length} deals, best first. All prices checked ${CHECKED_LABEL}.`
      : `Showing ${sorted.length} of ${deals.length} deals. All prices checked ${CHECKED_LABEL}.`;
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  refresh();
});
categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  refresh();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  refresh();
});
verdictSelect.addEventListener("change", () => {
  state.verdict = verdictSelect.value;
  refresh();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  refresh();
});
resetButton.addEventListener("click", () => {
  state.query = "";
  state.category = "all";
  state.store = "all";
  state.minDiscount = 0;
  state.verdict = "all";
  state.sort = "best-first";
  searchInput.value = "";
  categorySelect.value = "all";
  storeSelect.value = "all";
  discountSelect.value = "0";
  verdictSelect.value = "all";
  sortSelect.value = "best-first";
  refresh();
});

// A filtered view is shareable: ?q=oled&category=TVs&store=Amazon&discount=50
// &verdict=new-low&sort=lowest-price pre-fills the controls on load.
const params = new URLSearchParams(location.search);
const validSort = ["best-first", "biggest-discount", "lowest-price", "biggest-saving"];
if (params.get("q")) state.query = params.get("q");
if (params.get("category")) state.category = params.get("category");
if (params.get("store")) state.store = params.get("store");
if (["30", "50"].includes(params.get("discount"))) state.minDiscount = Number(params.get("discount"));
if (["new-low", "strong", "routine"].includes(params.get("verdict"))) state.verdict = params.get("verdict");
if (validSort.includes(params.get("sort"))) state.sort = params.get("sort");
searchInput.value = state.query;
categorySelect.value = state.category;
storeSelect.value = state.store;
discountSelect.value = String(state.minDiscount);
verdictSelect.value = state.verdict;
sortSelect.value = state.sort;

refresh();
