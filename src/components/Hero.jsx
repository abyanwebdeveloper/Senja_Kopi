import { ArrowDown, ArrowUpRight, Coffee } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import { OPENING_MONTH_LABEL } from '../data/opening.js';
import './Hero.css';

const FACTS = [
  { value: '100%', label: 'Biji kopi lokal Nusantara' },
  { value: '18 jam', label: 'Cold brew, diseduh perlahan' },
  { value: OPENING_MONTH_LABEL, label: 'Pintu kami segera terbuka' },
];

export default function Hero() {
  return (
    <section id="beranda" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="hero__container container">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Segera Hadir · Bintaro · 2026
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line" style={{ '--d': '0.12s' }}>
              Secangkir kopi,
            </span>
            <span className="hero__line" style={{ '--d': '0.22s' }}>
              langit yang
            </span>
            <span className="hero__line hero__line--accent" style={{ '--d': '0.32s' }}>
              <em>melambat.</em>
            </span>
          </h1>

          <p className="hero__desc" style={{ '--d': '0.46s' }}>
            Senja Kopi adalah ruang untuk berhenti sejenak—menikmati kopi Nusantara
            yang diseduh dengan sabar, sambil menyaksikan langit berubah warna.
          </p>

          <div className="hero__actions" style={{ '--d': '0.56s' }}>
            <a href="#waitlist" className="btn btn--amber hero__primary">
              Ikut Antrean Pembukaan
              <ArrowUpRight size={18} strokeWidth={2.4} />
            </a>
            <a href="#menu" className="hero__explore">
              <span className="hero__explore-icon" aria-hidden="true">
                <ArrowDown size={18} strokeWidth={2.2} />
              </span>
              <span className="hero__explore-text">
                <small>Intip dulu</small>
                <strong>Menu Andalan</strong>
              </span>
            </a>
          </div>

          <ul className="hero__facts" style={{ '--d': '0.68s' }} aria-label="Keunggulan Senja Kopi">
            {FACTS.map((fact) => (
              <li key={fact.value} className="hero__fact">
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" style={{ '--d': '0.35s' }}>
          <div className="hero__sun" aria-hidden="true" />
          <div className="hero__orbit" aria-hidden="true" />

          <figure className="hero__frame">
            <img
              src="/images/hero-coffee.webp"
              alt="Barista menuangkan susu segar ke cangkir kopi untuk latte art Senja Kopi"
              width="1000"
              height="1250"
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero__frame-shade" aria-hidden="true" />
          </figure>

          <div className="hero__seal" aria-hidden="true">
            <svg className="hero__seal-ring" viewBox="0 0 120 120">
              <defs>
                <path
                  id="seal-path"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text>
                <textPath href="#seal-path" startOffset="0" textLength="282" lengthAdjust="spacing">
                  SENJA KOPI • SEDUH PERLAHAN • NIKMATI PERLAHAN •
                </textPath>
              </text>
            </svg>
            <BrandMark size={40} className="hero__seal-mark" />
          </div>

          <a href="#menu" className="hero__card">
            <span className="hero__card-icon" aria-hidden="true">
              <Coffee size={20} strokeWidth={2} />
            </span>
            <span className="hero__card-text">
              <small>Signature Kami</small>
              <strong>Senja Latte</strong>
            </span>
            <span className="hero__card-arrow" aria-hidden="true">
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </span>
            <span className="sr-only">— lihat di menu andalan</span>
          </a>
        </div>
      </div>

      <div className="hero__horizon" aria-hidden="true">
        <svg viewBox="0 0 1440 170" preserveAspectRatio="none" focusable="false">
          <path
            d="M0 118 C 220 78 430 132 710 100 C 980 70 1190 122 1440 88"
            fill="none"
            stroke="rgba(242, 180, 94, 0.28)"
            strokeWidth="1.4"
          />
          <path
            d="M0 124 C 230 84 450 138 730 106 C 1000 76 1210 128 1440 96 L1440 170 L0 170 Z"
            fill="#241510"
            opacity="0.9"
          />
          <path
            d="M0 148 C 260 112 520 160 820 130 C 1090 104 1270 150 1440 126 L1440 170 L0 170 Z"
            fill="#180e0a"
          />
        </svg>
      </div>
    </section>
  );
}
