import type { OrderLine } from '../types/orderLine';

const key = import.meta.env.VITE_STORAGE_KEY;

export function saveOrderLine(orderLine: readonly OrderLine[]): void {
  localStorage.setItem(key, JSON.stringify(orderLine));
}

export function loadOrderLine(): OrderLine[] | null {
  const text = localStorage.getItem(key);
  if (text === null) return null;
  try {
    const data: unknown = JSON.parse(text);
    if (Array.isArray(data) && data.every(isOrderLine)) return data;
  } catch {}
  return null;
}

function isOrderLine(x: unknown): x is OrderLine {
  if (typeof x !== 'object' || x === null) return false;
  const a = x as Record<string, unknown>;
  return (
    typeof a.id === 'number' &&
    typeof a.product === 'string' &&
    typeof a.unitPrice === 'number' &&
    typeof a.quantity === 'number'
  );
}
