import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import { formatRupiah } from '../data/menu.js';
import { OPENING_SHORT_LABEL } from '../data/opening.js';
import { useCart } from '../context/CartContext.jsx';

export default function MenuModal({ item, onClose }) {
  const overlayRef = useRef(null);
  const closeRef = useRef(null);
  const { addItem } = useCart();

  useEffect(() => {
    if (!item) return undefined;

    const previouslyFocused = document.activeElement;
    document.body.classList.add('is-locked');

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !overlayRef.current) return;

      const focusable = Array.from(
        overlayRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeEl = document.activeElement;

      if (event.shiftKey && (activeEl === first || !overlayRef.current.contains(activeEl))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('is-locked');
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  return createPortal(
    <div
      className="menu-modal"
      ref={overlayRef}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="menu-modal__close"
        onClick={onClose}
        aria-label="Tutup detail menu"
      >
        <X size={22} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <div
        className="menu-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-modal-title"
        aria-describedby="menu-modal-desc"
      >
        <div className="menu-modal__media">
          <img src={item.image} alt={item.alt} width="800" height="620" decoding="async" />
          <span className="menu-modal__badge">{item.category}</span>
        </div>

        <div className="menu-modal__body">
          <span className="eyebrow">Detail Menu</span>
          <h3 id="menu-modal-title" className="menu-modal__title">
            {item.name}
          </h3>
          <p id="menu-modal-desc" className="menu-modal__story">
            {item.story}
          </p>

          <div className="menu-modal__notes">
            <span className="menu-modal__label">Catatan rasa</span>
            <ul>
              {item.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="menu-modal__meta">
            <div>
              <span>Harga perkenalan</span>
              <strong>{formatRupiah(item.price)}</strong>
            </div>
            <div>
              <span>Disajikan</span>
              <strong className="menu-modal__temp">{item.temp}</strong>
            </div>
          </div>

          <div className="menu-modal__actions">
            <button
              type="button"
              className="btn btn--block menu-modal__cta"
              onClick={() => {
                addItem(item.id);
                onClose();
              }}
            >
              <Plus size={17} strokeWidth={2.6} aria-hidden="true" />
              Tambah ke Keranjang
            </button>
            <a
              href="#waitlist"
              className="menu-modal__waitlist"
              onClick={onClose}
            >
              Ingatkan Saya Saat Buka
              <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>
          <p className="menu-modal__hint">Tersedia mulai soft opening, {OPENING_SHORT_LABEL}.</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
