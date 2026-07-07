/**
 * Shared USD currency formatting used by every vertical.
 * Verticals re-export these from their own data.js so their components
 * keep importing only from within the vertical (or shared/).
 */
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** "$89", "$18.99", "$1,299" */
export const formatUSD = (n) => usd.format(n);

/** Compact big-ticket prices: "$825K", "$2.4M" */
export const formatPriceShort = (n) => {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `$${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (n >= 1_000) return `$${Math.round(n / 1_000)}K`;
  return usd.format(n);
};
