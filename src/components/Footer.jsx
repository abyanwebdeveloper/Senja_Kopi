import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { OPENING_MONTH_LABEL } from '../data/opening.js';
import './Footer.css';

function InstagramIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const EXPLORE_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Cerita Kami', href: '#cerita' },
  { label: 'Menu Andalan', href: '#menu' },
  { label: 'Suasana', href: '#suasana' },
  { label: 'Tanya Jawab', href: '#kunjungi' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="grain" aria-hidden="true" />

      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#beranda" className="footer__logo">
              <BrandMark size={44} />
              <span>
                Senja<em>Kopi</em>
              </span>
            </a>
            <p>
              Ruang untuk melambat, menikmati kopi Nusantara, dan menyaksikan langit
              berubah warna—secangkir demi secangkir.
            </p>
            <a href="#waitlist" className="footer__cta">
              Ikut Waitlist
              <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer__col" aria-label="Jelajahi">
            <h3>Jelajahi</h3>
            <ul>
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Kunjungi</h3>
            <ul className="footer__contact">
              <li>
                <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                <span>Bintaro, Tangerang Selatan</span>
              </li>
              <li>
                <Clock size={16} strokeWidth={2} aria-hidden="true" />
                <span>Selasa – Minggu · 15.00 – 23.00 WIB</span>
              </li>
              <li>
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
                <a href="mailto:halo@senjakopi.id">halo@senjakopi.id</a>
              </li>
              <li>
                <InstagramIcon size={16} />
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @senjakopi.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__mega" aria-hidden="true">
          Senja Kopi
        </div>

        <div className="footer__bottom">
          <p>© 2026 Senja Kopi. Diseduh dengan sabar di Bintaro.</p>
          <p className="footer__credit">Segera hadir · {OPENING_MONTH_LABEL}</p>
        </div>
      </div>
    </footer>
  );
}
