import { useSyncExternalStore } from 'react';
import { HOUSES } from './houses';

const STORAGE_KEY = 'hp-house';
const listeners = new Set();

function readStoredHouse() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value && Object.hasOwn(HOUSES, value) ? value : null;
  } catch {
    return null; // storage unavailable (private browsing, etc)
  }
}

// One shared value, so every component using the hook sees the same house.
let current = readStoredHouse();

function applyHouseAttribute() {
  document.documentElement.setAttribute('data-house', current ?? 'default');
}
applyHouseAttribute();

function setHouse(id) {
  current = id;
  try {
    if (id) localStorage.setItem(STORAGE_KEY, id);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // theme just won't persist
  }
  applyHouseAttribute();
  listeners.forEach((notify) => notify());
}

function subscribe(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function useHouseTheme() {
  const house = useSyncExternalStore(subscribe, () => current);
  return { house, setHouse };
}
