import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Coffee,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { MAX_ITEM_QTY, useCart } from '../context/CartContext.jsx';
import { formatRupiah } from '../data/menu.js';
import {
  ORDER_EMAIL,
  ORDER_WHATSAPP_NUMBER,
  ORDERS_STORAGE_KEY,
  formatOrderCode,
} from '../data/order.js';
import './CartDrawer.css';

const STEP_EYEBROW = {
  cart: 'Pesananmu',
  checkout: 'Satu Langkah Lagi',
  success: 'Terima Kasih',
};

const PHONE_PATTERN = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
const EMPTY_CUSTOMER = { name: '', phone: '', type: 'dine-in', note: '' };

const ORDER_TYPES = [
  { value: 'dine-in', label: 'Minum di tempat', hint: 'Disajikan di meja', icon: Coffee },
  { value: 'takeaway', label: 'Dibungkus', hint: 'Siap dibawa pulang', icon: ShoppingBag },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function readOrders() {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrder(order) {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([...readOrders(), order]));
  } catch {
    /* Penyimpanan lokal tidak tersedia — nomor pesanan tetap ditampilkan. */
  }
}

function createOrderCode(stored) {
  let code = formatOrderCode();
  let attempts = 0;
  while (stored.some((entry) => entry.code === code) && attempts < 8) {
    code = formatOrderCode();
    attempts += 1;
  }
  return code;
}

function buildOrderMessage(order, typeLabel) {
  const lines = [
    `Halo Senja Kopi! Saya ${order.customer.name} ingin memesan:`,
    '',
    ...order.items.map((item) => `- ${item.qty}x ${item.name} = ${formatRupiah(item.lineTotal)}`),
    '',
    `Total: ${formatRupiah(order.subtotal)}`,
    `Nomor pesanan: ${order.code}`,
    `Disajikan: ${typeLabel}`,
    `WhatsApp: ${order.customer.phone}`,
  ];
  if (order.customer.note) lines.push(`Catatan: ${order.customer.note}`);
  return lines.join('\n');
}

function buildSendLink(order, typeLabel) {
  const text = buildOrderMessage(order, typeLabel);
  if (ORDER_WHATSAPP_NUMBER) {
    return `https://wa.me/${ORDER_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }
  const subject = `Pesanan ${order.code} — Senja Kopi`;
  return `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

function validateOrder(values) {
  const nextErrors = {};
  if (values.name.trim().length < 2) {
    nextErrors.name = 'Nama minimal 2 karakter.';
  }

  const phone = values.phone.replace(/[\s\-().]/g, '');
  if (!PHONE_PATTERN.test(phone)) {
    nextErrors.phone = 'Masukkan nomor WhatsApp yang valid, mis. 0812 3456 7890.';
  }

  return nextErrors;
}

export default function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    isOpen,
    closeCart,
    increment,
    decrement,
    removeItem,
    clearCart,
  } = useCart();

  const [step, setStep] = useState('cart');
  const [customer, setCustomer] = useState(EMPTY_CUSTOMER);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);

  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const successRef = useRef(null);
  const timerRef = useRef(null);
  const submittingRef = useRef(false);

  /* Reset the flow whenever the drawer is closed */
  useEffect(() => {
    if (isOpen) return;
    window.clearTimeout(timerRef.current);
    submittingRef.current = false;
    setStep('cart');
    setErrors({});
    setSubmitting(false);
    setOrder(null);
    setCustomer(EMPTY_CUSTOMER);
  }, [isOpen]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  /* Lock scroll, trap focus, close on Escape, restore focus on close */
  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    document.body.classList.add('is-locked');

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (!submittingRef.current) closeCart();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (node) => node.offsetParent !== null,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeEl = document.activeElement;
      const panel = panelRef.current;

      if (event.shiftKey && (activeEl === first || !panel.contains(activeEl))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (activeEl === last || !panel.contains(activeEl))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('is-locked');
      const fallback = document.querySelector('.nav__cart');
      const target =
        previouslyFocused && previouslyFocused !== document.body && previouslyFocused.isConnected
          ? previouslyFocused
          : fallback;
      if (target && typeof target.focus === 'function') {
        /* Tunggu satu tick agar fokus tidak tertimpa saat panel dilepas dari DOM */
        window.setTimeout(() => {
          if (target.isConnected) target.focus({ preventScroll: true });
        }, 0);
      }
    };
  }, [isOpen, closeCart]);

  /* Move focus to the most useful control of each step */
  useEffect(() => {
    if (!isOpen) return undefined;

    const target =
      step === 'checkout'
        ? nameRef.current
        : step === 'success'
          ? successRef.current
          : closeRef.current;

    const focusTimer = window.setTimeout(() => target?.focus({ preventScroll: true }), 80);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen, step]);

  if (!isOpen) return null;

  const firstName = order ? order.customer.name.split(/\s+/)[0] : '';
  const orderTypeLabel = order
    ? ORDER_TYPES.find((type) => type.value === order.customer.type)?.label ?? ''
    : '';

  const handleClose = () => {
    if (submittingRef.current) return;
    closeCart();
  };

  const handleOverlayDown = (event) => {
    if (event.target === event.currentTarget) handleClose();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCustomer((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  };

  const goToMenu = () => {
    closeCart();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.getElementById('menu')?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 140);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validateOrder(customer);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else phoneRef.current?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    timerRef.current = window.setTimeout(() => {
      const stored = readOrders();
      const newOrder = {
        code: createOrderCode(stored),
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          qty: item.qty,
          price: item.price,
          lineTotal: item.lineTotal,
        })),
        subtotal,
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.replace(/[\s\-().]/g, ''),
          type: customer.type,
          note: customer.note.trim(),
        },
        createdAt: new Date().toISOString(),
      };

      saveOrder(newOrder);
      clearCart();
      submittingRef.current = false;
      setSubmitting(false);
      setOrder(newOrder);
      setStep('success');
    }, 800);
  };

  return createPortal(
    <div className="cart">
      <div className="cart__overlay" aria-hidden="true" onMouseDown={handleOverlayDown} />

      <div
        ref={panelRef}
        className="cart__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart__head">
          <div>
            <span className="eyebrow">{STEP_EYEBROW[step]}</span>
            <h2 id="cart-title" className="cart__title">
              {step === 'cart' && (
                <>
                  Keranjang <em>Senja.</em>
                </>
              )}
              {step === 'checkout' && (
                <>
                  Data <em>Pesanan.</em>
                </>
              )}
              {step === 'success' && (
                <>
                  Pesanan <em>Diterima.</em>
                </>
              )}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="cart__close"
            onClick={handleClose}
            disabled={submitting}
            aria-label="Tutup keranjang"
          >
            <X size={20} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        {/* ---------- Step 1: cart ---------- */}
        {step === 'cart' && items.length === 0 && (
          <div className="cart__empty">
            <span className="cart__empty-icon" aria-hidden="true">
              <ShoppingBag size={30} strokeWidth={1.7} />
            </span>
            <h3>Keranjangmu masih tenang.</h3>
            <p>
              Belum ada yang dipilih. Mulai dari Senja Latte, atau lihat semua menu andalan
              kami.
            </p>
            <button type="button" className="btn btn--dark" onClick={goToMenu}>
              Lihat Menu
              <ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </div>
        )}

        {step === 'cart' && items.length > 0 && (
          <>
            <div className="cart__scroll">
              <ul className="cart__items" aria-label="Item di keranjang">
                {items.map((item) => (
                  <li className="cart-item" key={item.id}>
                    <img
                      className="cart-item__img"
                      src={item.image}
                      alt=""
                      width="800"
                      height="620"
                      decoding="async"
                    />
                    <div className="cart-item__body">
                      <span className="cart-item__cat">{item.category}</span>
                      <h3 className="cart-item__name">{item.name}</h3>
                      <span className="cart-item__price">
                        {formatRupiah(item.price)} / item
                      </span>

                      <div className="cart-item__row">
                        <div className="qty qty--sm" role="group" aria-label={`Jumlah ${item.name}`}>
                          <button
                            type="button"
                            onClick={() => decrement(item.id)}
                            aria-label={`Kurangi jumlah ${item.name}`}
                          >
                            <Minus size={14} strokeWidth={2.6} aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => increment(item.id)}
                            disabled={item.qty >= MAX_ITEM_QTY}
                            aria-label={`Tambah jumlah ${item.name}`}
                          >
                            <Plus size={14} strokeWidth={2.6} aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="cart-item__remove"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Hapus ${item.name} dari keranjang`}
                        >
                          <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <span className="cart-item__total">{formatRupiah(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cart__foot">
              <div className="cart__summary">
                <span>
                  Subtotal · {count} item
                </span>
                <strong>{formatRupiah(subtotal)}</strong>
              </div>
              <button
                type="button"
                className="btn btn--dark btn--block cart__primary"
                onClick={() => setStep('checkout')}
              >
                Lanjut Isi Data
                <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
              </button>
              <p className="cart__note">Pembayaran dilakukan langsung di kasir.</p>
              <button type="button" className="cart__link" onClick={clearCart}>
                Kosongkan keranjang
              </button>
            </div>
          </>
        )}

        {/* ---------- Step 2: checkout ---------- */}
        {step === 'checkout' && (
          <div className="cart__scroll">
            <form className="cart-form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
              <button
                type="button"
                className="cart-form__back"
                onClick={() => setStep('cart')}
                disabled={submitting}
              >
                <ArrowLeft size={15} strokeWidth={2.3} aria-hidden="true" />
                Kembali ke keranjang
              </button>

              <ul className="cart-form__summary" aria-label="Ringkasan pesanan">
                {items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.qty}× {item.name}
                    </span>
                    <span>{formatRupiah(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>

              <div className="cart-field">
                <label htmlFor="order-name">Nama lengkap</label>
                <input
                  ref={nameRef}
                  id="order-name"
                  name="name"
                  type="text"
                  placeholder="Mis. Ayu Lestari"
                  autoComplete="name"
                  value={customer.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'order-name-error' : undefined}
                />
                {errors.name && (
                  <p className="cart-field__error" id="order-name-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="cart-field">
                <label htmlFor="order-phone">Nomor WhatsApp</label>
                <input
                  ref={phoneRef}
                  id="order-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="0812 3456 7890"
                  autoComplete="tel"
                  value={customer.phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'order-phone-error' : 'order-phone-hint'}
                />
                {errors.phone ? (
                  <p className="cart-field__error" id="order-phone-error" role="alert">
                    {errors.phone}
                  </p>
                ) : (
                  <p className="cart-field__hint" id="order-phone-hint">
                    Kami pakai nomor ini untuk konfirmasi pesananmu.
                  </p>
                )}
              </div>

              <fieldset className="cart-form__types">
                <legend>Mau dinikmati bagaimana?</legend>
                <div className="cart-form__type-grid">
                  {ORDER_TYPES.map(({ value, label, hint, icon: Icon }) => {
                    const isActive = customer.type === value;
                    return (
                      <label
                        key={value}
                        className={`cart-type ${isActive ? 'is-active' : ''}`}
                      >
                        <input
                          type="radio"
                          name="type"
                          value={value}
                          checked={isActive}
                          onChange={handleChange}
                        />
                        <span className="cart-type__icon" aria-hidden="true">
                          <Icon size={17} strokeWidth={2} />
                        </span>
                        <span className="cart-type__text">
                          <strong>{label}</strong>
                          <small>{hint}</small>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="cart-field">
                <label htmlFor="order-note">
                  Catatan <span>opsional</span>
                </label>
                <textarea
                  id="order-note"
                  name="note"
                  rows="2"
                  maxLength={200}
                  placeholder="Mis. kurang manis, tanpa es"
                  value={customer.note}
                  onChange={handleChange}
                />
              </div>

              <div className="cart__summary cart__summary--total">
                <span>Total · {count} item</span>
                <strong>{formatRupiah(subtotal)}</strong>
              </div>

              <button
                type="submit"
                className="btn btn--dark btn--block cart__primary"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="cart__spinner" aria-hidden="true" />
                    Mencatat pesanan...
                  </>
                ) : (
                  <>
                    Kirim Pesanan
                    <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
                  </>
                )}
              </button>
              <p className="cart__note">
                Belum ada pembayaran di muka. Bayar di kasir saat pesanan diambil.
              </p>
            </form>
          </div>
        )}

        {/* ---------- Step 3: success ---------- */}
        {step === 'success' && order && (
          <div className="cart__scroll">
            <div className="cart-success" role="status" aria-live="polite" ref={successRef} tabIndex={-1}>
              <span className="cart-success__icon" aria-hidden="true">
                <Check size={28} strokeWidth={2.6} />
              </span>
              <h3 className="cart-success__title">
                Terima kasih, {firstName}!
                <em>Kopimu segera diseduh.</em>
              </h3>
              <p className="cart-success__text">
                Pesananmu sudah tercatat. Kirim ringkasan pesanan ke kami agar segera
                dikonfirmasi, lalu tunjukkan nomor pesanan ini di kasir saat kamu tiba.
              </p>

              <div className="cart-ticket">
                <div className="cart-ticket__head">
                  <span>Nomor Pesanan</span>
                  <strong>{order.code}</strong>
                </div>
                <ul className="cart-ticket__items">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.qty}× {item.name}
                      </span>
                      <span>{formatRupiah(item.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
                <div className="cart-ticket__total">
                  <span>Total</span>
                  <strong>{formatRupiah(order.subtotal)}</strong>
                </div>
                <dl className="cart-ticket__meta">
                  <div>
                    <dt>Nama</dt>
                    <dd>{order.customer.name}</dd>
                  </div>
                  <div>
                    <dt>WhatsApp</dt>
                    <dd>{order.customer.phone}</dd>
                  </div>
                  <div>
                    <dt>Disajikan</dt>
                    <dd>{orderTypeLabel}</dd>
                  </div>
                  {order.customer.note && (
                    <div>
                      <dt>Catatan</dt>
                      <dd>{order.customer.note}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="cart-success__actions">
                <a
                  className="btn btn--amber btn--block cart__primary"
                  href={buildSendLink(order, orderTypeLabel)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send size={16} strokeWidth={2.3} aria-hidden="true" />
                  {ORDER_WHATSAPP_NUMBER ? 'Kirim Pesanan via WhatsApp' : 'Kirim Pesanan via Email'}
                </a>
                <button
                  type="button"
                  className="btn btn--dark btn--block cart__primary"
                  onClick={closeCart}
                >
                  Selesai
                </button>
              </div>
              <button type="button" className="cart__link" onClick={closeCart}>
                Pesan menu lain
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
