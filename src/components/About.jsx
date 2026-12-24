import { Coffee, Flame, Heart } from 'lucide-react';
import BrandMark from './BrandMark.jsx';
import Reveal from './Reveal.jsx';
import './About.css';

const PILLARS = [
  { icon: Coffee, title: 'Biji Lokal', text: 'Dari petani Nusantara' },
  { icon: Flame, title: 'Seduh Sabar', text: 'Manual brew & slow bar' },
  { icon: Heart, title: 'Ruang Pulang', text: 'Tenang, hangat, akrab' },
];

export default function About() {
  return (
    <section id="cerita" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__media" y={34}>
            <figure className="about__img about__img--main">
              <img
                src="/images/story-craft.webp"
                alt="Biji kopi yang baru dipanggang didinginkan di cooling tray dengan lampu hangat"
                width="900"
                height="1125"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <figure className="about__img about__img--sub">
              <img
                src="/images/story-cups.webp"
                alt="Tiga cangkir kopi dengan latte art di atas meja kayu"
                width="700"
                height="700"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="about__stamp" aria-hidden="true">
              <BrandMark size={24} />
              <span>
                Diseduh
                <br />
                <em>dengan sabar</em>
              </span>
            </div>

            <p className="about__caption">Slow bar · Senja Kopi</p>
          </Reveal>

          <div className="about__content">
            <Reveal>
              <span className="eyebrow">Cerita Kami</span>
            </Reveal>

            <Reveal delay={70}>
              <h2 id="about-title" className="section-title about__title">
                Kami percaya, kopi terbaik dinikmati saat langit <em>melambat.</em>
              </h2>
            </Reveal>

            <Reveal delay={130} className="about__text">
              <p>
                Senja Kopi lahir dari kebiasaan sederhana: berhenti sejenak saat matahari
                mulai turun. Kami ingin menghadirkan tempat kecil di Bintaro untuk menikmati
                kopi Nusantara yang diseduh dengan sabar—tanpa terburu-buru, tanpa perlu
                berpura-pura.
              </p>
              <p>
                Setiap cangkir diracik dari biji pilihan petani lokal, dipanggang dalam batch
                kecil, lalu diseduh oleh barista yang mengenal karakter tiap bijinya.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <ul className="about__pillars">
                {PILLARS.map(({ icon: Icon, title, text }) => (
                  <li className="about__pillar" key={title}>
                    <span className="about__pillar-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <span className="about__pillar-copy">
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={250}>
              <blockquote className="about__quote">
                “Kopi bukan sekadar minuman. Ia alasan untuk duduk lebih lama.”
                <cite>— Tim Senja Kopi</cite>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
