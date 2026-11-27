// Filtering and sorting for the deal list. Pure functions over the deal array,
// so the same rules drive the page, the counts and the screenshots.

import { VERDICT_RANK } from "./deals.js";

// Money helpers.
export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saving(deal) {
  return deal.usual - deal.sale;
}

// Default state: every filter open, best discounts first.
export function defaultState() {
  return { q: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };
}

// Read the state from the page URL so a link can open a filtered view.
export function stateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const state = defaultState();
  if (params.get("q")) state.q = params.get("q");
  if (params.get("cat")) state.category = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  const min = parseInt(params.get("min") || "0", 10);
  if (!Number.isNaN(min)) state.minDiscount = min;
  if (params.get("sort")) state.sort = params.get("sort");
  return state;
}

// Write the state back to the URL without reloading the page.
export function stateToUrl(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All") params.set("cat", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount) params.set("min", String(state.minDiscount));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  const url = window.location.pathname + (query ? "?" + query : "");
  window.history.replaceState(null, "", url);
}

export function applyFilters(deals, state) {
  const needle = state.q.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (needle) {
      const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

export function applySort(deals, sort) {
  const list = deals.slice();
  switch (sort) {
    case "discount":
      return list.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
    case "saving":
      return list.sort((a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a));
    case "price-low":
      return list.sort((a, b) => a.sale - b.sale);
    case "price-high":
      return list.sort((a, b) => b.sale - a.sale);
    case "verdict":
      return list.sort(
        (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a),
      );
    default:
      return list;
  }
}

export function totals(deals) {
  const stores = new Set(deals.map((d) => d.store));
  const totalSaving = deals.reduce((sum, d) => sum + saving(d), 0);
  const best = deals.reduce((top, d) => Math.max(top, discountPct(d)), 0);
  return { count: deals.length, stores: stores.size, totalSaving, best };
}
