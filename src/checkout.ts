export interface CartItem {
  readonly unitPriceCents: number;
  readonly quantity: number;
}

export function calculateTotalCents(cart: readonly CartItem[]): number {
  const lineTotals = cart.map(({ unitPriceCents, quantity }) => unitPriceCents * quantity);
  return lineTotals.reduce((total, lineTotal) => total + lineTotal, 0);
}
