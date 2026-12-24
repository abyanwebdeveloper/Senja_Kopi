import { useCallback, useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS, formatRupiah } from '../data/menu.js';
import Reveal from './Reveal.jsx';
import MenuModal from './MenuModal.jsx';
import { useCart } from '../context/CartContext.jsx';
import './Menu.css';

export default function Menu() {
  const [active, setActive] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const { addItem } = useCart();

  const closeModal = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    const result = { Semua: MENU_ITEMS.length };
    CATEGORIES.forEach((category) => {
      if (category !== 'Semua') {
        result[category] = MENU_ITEMS.filter((item) => item.category === category).length;
      }
    });
    return result;
  }, []);

  const visibleItems = useMemo(
    () =>
      active === 'Semua'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === active),
    [active],
  );

  return (
    <section id="menu" className="menu section" aria-labelledby="menu-title">
      <div className="menu__glow menu__glow--left" aria-hidden="true" />
      <div className="menu__glow menu__glow--right" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="container menu__container">
        <div className="menu__top">
          <Reveal className="menu__heading">
            <span className="eyebrow eyebrow--light">Menu Andalan</span>
            <h2 id="menu-title" className="section-title section-title--light">
              Diseduh untuk dinikmati <em>perlahan.</em>
            </h2>
          </Reveal>

          <Reveal className="menu__aside" delay={110}>
            <p>
              Dari espresso yang tegas hingga seduhan manual yang lembut—setiap racikan
              dibuat untuk menemani senjamu. Harga perkenalan berlaku saat pembukaan.
            </p>
            <a href="#waitlist" className="menu__aside-link">
              Dapatkan bocoran menu rahasia
              <ArrowUpRight size={16} strokeWidth={2.3} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="menu__bar">
          <div className="menu__filters" role="group" aria-label="Filter kategori menu">
            {CATEGORIES.map((category) => {
              const isActive = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`menu__filter ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActive(category)}
                >
                  {category}
                  <span className="menu__filter-count">{counts[category]}</span>
                </button>
              );
            })}
          </div>

          <p className="menu__count" role="status" aria-live="polite">
            Menampilkan <strong>{visibleItems.length}</strong> dari {MENU_ITEMS.length} menu
          </p>
        </div>

        <div className="menu__grid" key={active}>
          {visibleItems.map((item, index) => (
            <article
              key={item.id}
              className="menu-card"
              style={{ '--i': index }}
            >
              <div className="menu-card__media">
                <img
                  src={item.image}
                  alt={item.alt}
                  width="800"
                  height="620"
                  loading="lazy"
                  decoding="async"
                />
                {item.badge && (
                  <span
                    className={`menu-card__badge ${
                      item.featured ? 'menu-card__badge--hot' : ''
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                <span className="menu-card__price">{formatRupiah(item.price)}</span>
              </div>

              <div className="menu-card__body">
                <div className="menu-card__meta">
                  <span className="menu-card__cat">{item.category}</span>
                  <span className="menu-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="menu-card__title">{item.name}</h3>
                <p className="menu-card__desc">{item.description}</p>

                <div className="menu-card__foot">
                  <ul className="menu-card__notes" aria-label="Catatan rasa">
                    {item.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="menu-card__add"
                    onClick={() => addItem(item.id)}
                    aria-label={`Tambah ${item.name} ke keranjang`}
                  >
                    <Plus size={15} strokeWidth={2.8} aria-hidden="true" />
                    Tambah
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="menu-card__hit"
                onClick={() => setSelected(item)}
                aria-label={`Lihat detail ${item.name}, ${formatRupiah(item.price)}`}
              />
            </article>
          ))}
        </div>

        <Reveal className="menu__foot" delay={80}>
          <p>
            <Sparkles size={18} strokeWidth={2} aria-hidden="true" />
            <span>
              Menu lengkap—termasuk cokelat panas dan teh herbal—tersedia saat pembukaan.
            </span>
          </p>
          <a href="#waitlist" className="btn btn--outline-light menu__foot-btn">
            Amankan Kursi Kamu
            <ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <MenuModal item={selected} onClose={closeModal} />
    </section>
  );
}
