import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import './CartDrawer.css';

export default function CartToast() {
  const { toast, openCart, dismissToast } = useCart();

  if (!toast) return null;

  return (
    <div className="cart-toast" key={toast.key} role="status" aria-live="polite">
      <span className="cart-toast__icon" aria-hidden="true">
        <Check size={15} strokeWidth={2.6} />
      </span>
      <span className="cart-toast__text">
        <strong>{toast.name}</strong> ditambahkan ke keranjang
      </span>
      <button
        type="button"
        className="cart-toast__action"
        onClick={() => {
          dismissToast();
          openCart();
        }}
      >
        Lihat Keranjang
      </button>
      <button
        type="button"
        className="cart-toast__close"
        onClick={dismissToast}
        aria-label="Tutup notifikasi"
      >
        <X size={14} strokeWidth={2.4} aria-hidden="true" />
      </button>
    </div>
  );
}
