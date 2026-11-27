// DOM rendering for the deal finder: deal cards, the cross-store compare strip
// and the stats bar. Builds plain DOM nodes (no innerHTML from data) so a deal's
// text can never inject markup.

import { CHECKED_AT, COMPARES, VERDICT_LABELS } from "./deals.js";
import { discountPct, money, saving } from "./filters.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function verdictBadge(verdict) {
  return el("span", "verdict verdict-" + verdict, VERDICT_LABELS[verdict]);
}

export function dealCard(deal) {
  const card = el("article", "deal-card");
  card.id = "deal-" + deal.id;

  const top = el("div", "deal-top");
  top.appendChild(el("span", "store-chip store-" + deal.store.toLowerCase().replace(/ /g, "-"), deal.store));
  top.appendChild(el("span", "deal-category", deal.category));
  card.appendChild(top);

  card.appendChild(el("h3", "deal-name", deal.name));

  const prices = el("div", "deal-prices");
  prices.appendChild(el("span", "sale-price", money(deal.sale)));
  const usual = el("span", "usual-price", money(deal.usual));
  usual.title = "Usual price";
  prices.appendChild(usual);
  prices.appendChild(el("span", "discount-badge", "-" + discountPct(deal) + "%"));
  card.appendChild(prices);
  card.appendChild(el("p", "deal-saving", "You save " + money(saving(deal))));

  const verdictRow = el("div", "deal-verdict");
  verdictRow.appendChild(verdictBadge(deal.verdict));
  card.appendChild(verdictRow);
  card.appendChild(el("p", "deal-evidence", deal.evidence));

  const meta = el("p", "deal-meta");
  meta.appendChild(document.createTextNode("Checked " + CHECKED_AT + " · Source: " + deal.source));
  card.appendChild(meta);

  const link = el("a", "deal-link", "View at " + deal.store + " \u2192");
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  card.appendChild(link);

  return card;
}

export function renderDeals(container, deals) {
  container.replaceChildren();
  if (deals.length === 0) {
    const empty = el(
      "p",
      "empty-note",
      "No deals match those filters. Clear the search or lower the minimum discount.",
    );
    container.appendChild(empty);
    return;
  }
  for (const deal of deals) container.appendChild(dealCard(deal));
}

export function renderCount(node, shown, total) {
  node.textContent = shown === total ? total + " deals" : shown + " of " + total + " deals";
}

export function renderStats(node, stats) {
  node.replaceChildren();
  const items = [
    [String(stats.count), "deals checked today"],
    [String(stats.stores), "stores"],
    [money(stats.totalSaving), "total savings if you bought one of each"],
    ["up to " + stats.best + "%", "biggest discount"],
  ];
  for (const [value, label] of items) {
    const item = el("div", "stat");
    item.appendChild(el("span", "stat-value", value));
    item.appendChild(el("span", "stat-label", label));
    node.appendChild(item);
  }
}

export function renderCompares(container) {
  container.replaceChildren();
  for (const cmp of COMPARES) {
    const card = el("section", "compare-card");
    card.appendChild(el("h3", "compare-product", cmp.product));
    const rows = el("div", "compare-rows");
    for (const offer of cmp.offers) {
      const row = el("div", "compare-row");
      row.appendChild(el("span", "compare-store", offer.store));
      row.appendChild(el("span", "compare-price", money(offer.price)));
      const cheapest = cmp.offers.every((o) => o === offer || offer.price < o.price);
      if (cheapest && cmp.offers.length > 1) row.appendChild(el("span", "compare-best", "CHEAPEST"));
      const link = el("a", "compare-link", "View \u2192");
      link.href = offer.url;
      link.target = "_blank";
      link.rel = "noopener";
      row.appendChild(link);
      rows.appendChild(row);
    }
    card.appendChild(rows);
    card.appendChild(el("p", "compare-note", cmp.note));
    container.appendChild(card);
  }
}
