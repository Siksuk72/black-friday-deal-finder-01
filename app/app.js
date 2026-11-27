// Wiring for the deal finder: reads the state from the URL, renders the list,
// and re-renders on every search, filter or sort change.

import { CATEGORIES, DEALS, STORES } from "./deals.js";
import {
  applyFilters,
  applySort,
  stateFromUrl,
  stateToUrl,
  totals,
} from "./filters.js";
import { renderCompares, renderCount, renderDeals, renderStats } from "./render.js";

const state = stateFromUrl();

const searchInput = document.getElementById("search");
const categoryChips = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const grid = document.getElementById("deal-grid");
const countNode = document.getElementById("deal-count");
const statsNode = document.getElementById("stats");
const compareNode = document.getElementById("compare-list");

function buildChips() {
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip" + (state.category === "All" ? " chip-active" : "");
  all.textContent = "All";
  all.dataset.category = "All";
  categoryChips.appendChild(all);
  for (const category of CATEGORIES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (state.category === category ? " chip-active" : "");
    chip.textContent = category;
    chip.dataset.category = category;
    categoryChips.appendChild(chip);
  }
  categoryChips.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    refresh();
  });
}

function buildStoreOptions() {
  for (const store of STORES) {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    storeSelect.appendChild(option);
  }
}

function syncControls() {
  searchInput.value = state.q;
  storeSelect.value = state.store;
  discountSelect.value = String(state.minDiscount);
  sortSelect.value = state.sort;
  for (const chip of categoryChips.querySelectorAll("button[data-category]")) {
    chip.classList.toggle("chip-active", chip.dataset.category === state.category);
  }
}

function refresh() {
  const filtered = applyFilters(DEALS, state);
  const sorted = applySort(filtered, state.sort);
  renderDeals(grid, sorted);
  renderCount(countNode, sorted.length, DEALS.length);
  syncControls();
  stateToUrl(state);
}

searchInput.addEventListener("input", () => {
  state.q = searchInput.value;
  refresh();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = parseInt(discountSelect.value, 10) || 0;
  refresh();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  refresh();
});

buildChips();
buildStoreOptions();
renderStats(statsNode, totals(DEALS));
renderCompares(compareNode);
refresh();

// A ?view=compare link opens the page scrolled to the cross-store comparison.
if (new URLSearchParams(window.location.search).get("view") === "compare") {
  document.getElementById("compare").scrollIntoView();
}
