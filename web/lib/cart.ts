"use client";

import { useSyncExternalStore } from "react";
import { findProduct } from "./products";

export type CartLine = { id: string; size: string; quantity: number };

const KEY = "sashiko_cart_v2";
export const MAX_QUANTITY = 10;
const EMPTY: CartLine[] = [];

let lines: CartLine[] | null = null;
const listeners = new Set<() => void>();

/** Data di localStorage bisa rusak atau produknya sudah dihapus, jadi disaring dulu. */
function parse(raw: string | null): CartLine[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return EMPTY;
    return data.filter(
      (l): l is CartLine =>
        !!findProduct(l?.id)?.sizes.includes(l.size) &&
        Number.isInteger(l.quantity) &&
        l.quantity > 0 &&
        l.quantity <= MAX_QUANTITY,
    );
  } catch {
    return EMPTY;
  }
}

function read(): CartLine[] {
  if (!lines) {
    try {
      lines = parse(localStorage.getItem(KEY));
    } catch {
      lines = EMPTY;
    }
  }
  return lines;
}

function write(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Penyimpanan browser diblokir: keranjang tetap jalan sampai halaman ditutup.
  }
  listeners.forEach((f) => f());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    lines = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);

const same = (l: CartLine, id: string, size: string) => l.id === id && l.size === size;

export function addToCart(id: string, size: string, quantity: number) {
  const current = read();
  const existing = current.find((l) => same(l, id, size));
  if (existing) setQuantity(id, size, existing.quantity + quantity);
  else write([...current, { id, size, quantity: Math.min(quantity, MAX_QUANTITY) }]);
}

export function setQuantity(id: string, size: string, quantity: number) {
  const q = Math.min(quantity, MAX_QUANTITY);
  write(
    q < 1
      ? read().filter((l) => !same(l, id, size))
      : read().map((l) => (same(l, id, size) ? { ...l, quantity: q } : l)),
  );
}

export const clearCart = () => write(EMPTY);
