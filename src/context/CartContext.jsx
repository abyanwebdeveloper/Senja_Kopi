import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MENU_ITEMS } from '../data/menu.js';
import { CART_STORAGE_KEY } from '../data/order.js';

export const MAX_ITEM_QTY = 20;

const MENU_BY_ID = new Map(MENU_ITEMS.map((item) => [item.id, item]));
const TOAST_DURATION = 2800;

const CartContext = createContext(null);

function clampQty(value) {
  const qty = Math.floor(Number(value) || 0);
  return Math.min(MAX_ITEM_QTY, Math.max(0, qty));
}

function sanitizeEntries(value) {
  if (!Array.isArray(value)) return [];

  const merged = new Map();
  value.forEach((entry) => {
    if (!entry || !MENU_BY_ID.has(entry.id)) return;
    const qty = clampQty(entry.qty);
    if (qty < 1) return;
    merged.set(entry.id, Math.min(MAX_ITEM_QTY, (merged.get(entry.id) || 0) + qty));
  });

  return Array.from(merged, ([id, qty]) => ({ id, qty }));
}

function readStoredCart() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    return raw ? sanitizeEntries(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

function writeStoredCart(entries) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* Penyimpanan lokal tidak tersedia — keranjang tetap berfungsi selama halaman terbuka. */
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);
  const [recent, setRecent] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    writeStoredCart(entries);
  }, [entries]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  /* Sinkronkan keranjang antar-tab lewat event storage */
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== CART_STORAGE_KEY) return;
      try {
        setEntries(sanitizeEntries(event.newValue ? JSON.parse(event.newValue) : []));
      } catch {
        setEntries([]);
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const dismissToast = useCallback(() => {
    window.clearTimeout(toastTimer.current);
    setRecent(null);
  }, []);

  const addItem = useCallback((id, amount = 1) => {
    const menuItem = MENU_BY_ID.get(id);
    if (!menuItem) return;

    const qty = Math.min(MAX_ITEM_QTY, Math.max(1, clampQty(amount) || 1));

    setEntries((previous) => {
      const exists = previous.some((entry) => entry.id === id);
      if (exists) {
        return previous.map((entry) =>
          entry.id === id
            ? { ...entry, qty: Math.min(MAX_ITEM_QTY, entry.qty + qty) }
            : entry,
        );
      }
      return [...previous, { id, qty }];
    });

    const nonce = Date.now();
    setRecent({ id, name: menuItem.name, qty, nonce, key: `${id}-${nonce}` });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setRecent(null), TOAST_DURATION);
  }, []);

  const setQty = useCallback((id, value) => {
    const qty = clampQty(value);
    setEntries((previous) => {
      if (qty < 1) return previous.filter((entry) => entry.id !== id);
      return previous.map((entry) => (entry.id === id ? { ...entry, qty } : entry));
    });
  }, []);

  const increment = useCallback((id) => {
    setEntries((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? { ...entry, qty: Math.min(MAX_ITEM_QTY, entry.qty + 1) }
          : entry,
      ),
    );
  }, []);

  const decrement = useCallback((id) => {
    setEntries((previous) =>
      previous
        .map((entry) => (entry.id === id ? { ...entry, qty: entry.qty - 1 } : entry))
        .filter((entry) => entry.qty > 0),
    );
  }, []);

  const removeItem = useCallback((id) => {
    setEntries((previous) => previous.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setEntries([]);
  }, []);

  const value = useMemo(() => {
    const items = entries
      .map((entry) => {
        const menuItem = MENU_BY_ID.get(entry.id);
        if (!menuItem) return null;
        return {
          ...menuItem,
          qty: entry.qty,
          lineTotal: menuItem.price * entry.qty,
        };
      })
      .filter(Boolean);

    return {
      items,
      count: items.reduce((total, item) => total + item.qty, 0),
      subtotal: items.reduce((total, item) => total + item.lineTotal, 0),
      isOpen,
      recent,
      toast: isOpen ? null : recent,
      openCart,
      closeCart,
      dismissToast,
      addItem,
      setQty,
      increment,
      decrement,
      removeItem,
      clearCart,
    };
  }, [
    entries,
    isOpen,
    recent,
    openCart,
    dismissToast,
    closeCart,
    addItem,
    setQty,
    increment,
    decrement,
    removeItem,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart harus dipakai di dalam <CartProvider>.');
  }
  return context;
}
