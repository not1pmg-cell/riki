// Inventory feature: one cached read of the local practice collection.
// Screens mutate through the legacy helpers, then invalidate this query so every
// subscriber (backpack, profile counters, item detail) reads the same snapshot.
import { queryClient, useQuery } from '../query-client.js';

export const INVENTORY_KEY = ['inventory'];

// app.js declares its store with `const S`, so it is a global lexical binding
// rather than a window property. Resolve it from the shared global scope.
function appState() {
  try { return typeof S !== 'undefined' ? S : window.S; } catch (e) { return window.S; }
}

function giftCatalog() {
  try { return typeof GIFTS !== 'undefined' ? GIFTS : (window.GIFTS || []); } catch (e) { return window.GIFTS || []; }
}

export function readInventory() {
  const state = appState();
  const items = state && Array.isArray(state.inv) ? state.inv : [];
  const gifts = giftCatalog();
  return items.map((item) => {
    const gift = gifts[item.g];
    return {
      id: String(item.id),
      name: item.n || (gift && gift.n) || 'Virtual item',
      v: Number(item.v) || 0,
      m: item.m || '',
      img: item.img
    };
  });
}

export function invalidateInventory() {
  queryClient.invalidate('["inventory"]');
}

export function useInventory() {
  return useQuery({ key: INVENTORY_KEY, queryFn: readInventory, staleTime: 0 });
}

export function useInventoryCount() {
  const { data } = useInventory();
  return (data || []).length;
}
