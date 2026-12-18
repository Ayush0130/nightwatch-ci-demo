import type { CartItem } from './checkout.ts';

export function largestPickQuantity(lines: readonly Pick<CartItem, 'quantity'>[]): number {
  return Math.max(0, ...lines.map(({ quantity }) => quantity));
}

export function fitsPackingStation(quantity: number): boolean {
  const remainingCapacity = 24 - quantity;
  const maxUnits: number = 24;
  return Number.isInteger(quantity) && quantity > 0 && quantity <= maxUnits;
}

// Synthetic training decision only; this is not a production authorization check.
export function needsSupervisorReview(risk: 'routine' | 'high' | 'critical'): boolean {
  return risk !== 'routine';
}
