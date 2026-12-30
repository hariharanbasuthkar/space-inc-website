// Works out a quotation from a design: what it needs, what each part costs, and what fits the budget.
import { FINISHES, PRICES, WORK } from './rates.js';

export const FT = 3.28084, money = n => '₹' + Math.round(n).toLocaleString('en-IN');
const near = n => Math.round(n / 100) * 100;

export function budgetOf(text) { // "12 lakh", "1.2 cr", "12,00,000", or just "12", which means lakh
  const m = /^\s*(?:₹|rs\.?|inr)?\s*(\d[\d,]*(?:\.\d+)?|\.\d+)\s*(crores?|cr|lakhs?|lacs?|l|thousand|k)?\s*(?:rupees|\/-)?\s*$/i.exec(text || ''); if (!m) return null;
  const n = +m[1].replace(/,/g, ''), u = (m[2] || '').toLowerCase(), v = Math.round(n * (u.startsWith('c') ? 1e7 : u.startsWith('l') ? 1e5 : u ? 1e3 : n < 1000 ? 1e5 : 1));
  return v > 0 && v <= 1e10 ? v : null;
}
export function priceOf(id, group) {
  const p = PRICES.find(([w]) => typeof w === 'string' ? w === group?.toUpperCase() : w.test(id));
  return p ? { unit: p[1], rates: p[2], need: p[3] } : null;
}
export function line(key, room, name, qty, unit, rates, need, more = {}) { return { key, room, name, qty, unit, cost: rates.map(r => near(r * qty)), need, ...more }; }
export function pieceLine(room, id, name, group, count, feet) { // feet: how long it runs along the wall
  const p = priceOf(id, group), key = `${room}|${id}`; if (!p) return { key, room, name, qty: count, unit: 'each', cost: null };
  const one = p.unit === 'each' ? 1 : p.unit === 'rft' ? feet : feet * (/loft/.test(id) ? 9 : 7);
  return line(key, room, name, Math.round(one * count * 10) / 10, p.unit === 'front' ? 'sq ft' : p.unit, p.rates, p.need, { count });
}
export { FINISHES, WORK };

// Fit the lines to a budget. pins: { key: 0 | 1 | 2 | 'x' } is what the customer has fixed; first is the room that matters most.
// Too dear: start with the simplest finish and leave out what can wait. Room to spare: raise the finish, most needed things first.
export function fit(lines, { budget = null, first = null, pins = {} } = {}) {
  const priced = lines.filter(l => l.cost), out = priced.filter(l => pins[l.key] === 'x'), L = priced.filter(l => pins[l.key] !== 'x').map(l => ({ ...l, pin: Number.isInteger(pins[l.key]), at: Number.isInteger(pins[l.key]) ? pins[l.key] : budget ? 0 : 1 }));
  const rank = l => l.need - (l.need > 1 && l.room === first ? 1.5 : 0), now = l => l.cost[l.at], sum = a => a.reduce((t, l) => t + now(l), 0);
  const least = sum(L), most = L.reduce((t, l) => t + (l.pin ? now(l) : l.cost[2]), 0); let total = least; const later = new Set();
  if (budget) {
    const loose = L.filter(l => !l.pin && l.need > 1).sort((a, b) => rank(b) - rank(a) || now(b) - now(a));
    for (const l of loose) if (total > budget) { later.add(l); total -= now(l); }
    for (const l of [...later].reverse()) if (total + now(l) <= budget) { later.delete(l); total += now(l); }
    if (!later.size) for (const g of [1, 2]) for (const l of L.slice().sort((a, b) => rank(a) - rank(b) || now(b) - now(a))) if (!l.pin && l.at === g - 1 && total - now(l) + l.cost[g] <= budget) { total += l.cost[g] - now(l); l.at = g; }
  }
  return { lines: L.filter(l => !later.has(l)), later: L.filter(l => later.has(l)), out, ask: lines.filter(l => !l.cost), total, least, most, over: budget ? Math.max(0, total - budget) : 0, left: budget ? Math.max(0, budget - total) : 0 };
}
