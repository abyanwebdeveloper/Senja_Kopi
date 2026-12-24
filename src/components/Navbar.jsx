import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { useCart } from '../context/CartContext.jsx';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda', index: '01' },
  { id: 'cerita', label: 'Cerita', index: '02' },
  { id: 'menu', label: 'Menu', index: '03' },
  { id: 'suasana', label: 'Suasana', index: '04' },
  { id: 'kunjungi', label: 'Kunjungi', index: '05' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('beranda');
  const { count, openCart } = useCart();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const closeMenu = useCallback(() => setOpen(false), []);

  /* Floating pill state once the page moves */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Scroll spy for the active nav item */
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Lock scroll + close on Escape while the mobile drawer is open */
  useEffect(() => {
    if (!open) return undefined;

    document.body.classList.add('is-locked');
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      /* Focus trap: keep keyboard navigation inside the header while the drawer is open */
      if (event.key !== 'Tab') return;
      const root = headerRef.current;
      if (!root) return;

      const focusable = Array.from(
        root.querySelectorAll('a[href], button:not([disabled])'),
      ).filter((node) => node.tabIndex >= 0 && node.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeEl = document.activeElement;

      if (event.shiftKey && (activeEl === first || !root.contains(activeEl))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (activeEl === last || !root.contains(activeEl))) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner">
        <a href="#beranda" className="nav__brand" onClick={closeMenu}>
          <BrandMark size={38} className="nav__brand-mark" />
          <span className="nav__brand-text">
            <span className="nav__brand-name">
              Senja<em>Kopi</em>
            </span>
            <span className="nav__brand-tag">Coffee &amp; Slow Living</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav__link ${active === link.id ? 'is-active' : ''}`}
              aria-current={active === link.id ? 'location' : undefined}
            >
              <span className="nav__link-index">{link.index}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__cart"
            title={count > 0 ? `Keranjang, ${count} item` : 'Keranjang pesanan'}
            onClick={() => {
              setOpen(false);
              openCart();
            }}
          >
            <ShoppingBag size={18} strokeWidth={2.2} aria-hidden="true" />
            <span className="nav__cart-label">Keranjang</span>
            {count > 0 && <span className="nav__cart-count">{count > 99 ? '99+' : count}</span>}
          </button>

          <a href="#waitlist" className="btn btn--amber nav__cta" onClick={closeMenu}>
            Ikut Waitlist
            <ArrowUpRight size={17} strokeWidth={2.4} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} strokeWidth={2.2} /> : <Menu size={24} strokeWidth={2.2} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`nav__mobile ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="nav__mobile-glow" aria-hidden="true" />
        <nav className="nav__mobile-nav" aria-label="Navigasi seluler">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav__mobile-link"
              onClick={closeMenu}
              style={{ '--i': i }}
              tabIndex={open ? 0 : -1}
            >
              <span className="nav__mobile-index">{link.index}</span>
              <span>{link.label}</span>
              <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="nav__mobile-foot">
          <button
            type="button"
            className="btn btn--outline-light btn--block"
            onClick={() => {
              setOpen(false);
              openCart();
            }}
            tabIndex={open ? 0 : -1}
          >
            <ShoppingBag size={17} strokeWidth={2.2} aria-hidden="true" />
            Lihat Keranjang{count > 0 ? ` (${count})` : ''}
          </button>
          <a href="#waitlist" className="btn btn--amber btn--block" onClick={closeMenu} tabIndex={open ? 0 : -1}>
            Ikut Antrean Pembukaan
            <ArrowUpRight size={17} strokeWidth={2.4} />
          </a>
          <p tabIndex={open ? 0 : -1}>
            Bintaro, Tangerang Selatan
            <br />
            Segera hadir · Mei 2026
          </p>
        </div>
      </div>
    </header>
  );
}
