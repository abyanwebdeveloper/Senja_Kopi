import { Sunset } from 'lucide-react';
import Reveal from './Reveal.jsx';
import './Vibe.css';

const TILES = [
  {
    key: 'interior',
    tag: 'Interior',
    title: 'Sudut paling tenang untuk sore hari.',
    image: '/images/gallery-interior.webp',
    alt: 'Suasana interior kafe dengan lampu gantung hangat, tanaman hijau, dan meja kayu',
    width: 1000,
    height: 1250,
  },
  {
    key: 'sunset',
    tag: 'Golden Hour',
    title: 'Langit yang selalu datang tepat waktu.',
    image: '/images/gallery-sunset.webp',
    alt: 'Langit senja berwarna jingga dan lembayung dengan siluet pepohonan',
    width: 1000,
    height: 760,
  },
  {
    key: 'cheers',
    tag: 'Kebersamaan',
    title: 'Diseduh untuk berbagi cerita.',
    image: '/images/gallery-cheers.webp',
    alt: 'Tiga tangan mengangkat cangkir kopi dan es kopi dalam sebuah toast bersama',
    width: 900,
    height: 760,
  },
];

export default function Vibe() {
  return (
    <section id="suasana" className="vibe section" aria-labelledby="vibe-title">
      <div className="container">
        <div className="vibe__head">
          <Reveal>
            <span className="eyebrow">Suasana</span>
            <h2 id="vibe-title" className="section-title vibe__title">
              Tempat sederhana untuk sore yang <em>berarti.</em>
            </h2>
          </Reveal>

          <Reveal className="vibe__aside" delay={100}>
            <p>
              Bayangkan lampu kuning yang hangat, aroma kopi yang baru diseduh, dan musik
              yang tidak pernah tergesa. Kami sedang menyiapkannya untukmu.
            </p>
          </Reveal>
        </div>

        <div className="vibe__grid">
          {TILES.slice(0, 2).map((tile, index) => (
            <Reveal
              key={tile.key}
              as="article"
              className={`vibe__tile vibe__tile--${tile.key}`}
              delay={index * 80}
              y={34}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                width={tile.width}
                height={tile.height}
                loading="lazy"
                decoding="async"
              />
              <span className="vibe__tag">{tile.tag}</span>
              <div className="vibe__overlay">
                <h3>{tile.title}</h3>
              </div>
            </Reveal>
          ))}

          <Reveal className="vibe__tile vibe__tile--quote" delay={140} y={34}>
            <span className="vibe__quote-icon" aria-hidden="true">
              <Sunset size={30} strokeWidth={1.8} />
            </span>
            <blockquote>“Tidak semua hal harus buru-buru.”</blockquote>
            <span className="vibe__quote-source">— Catatan dinding Senja Kopi</span>
          </Reveal>

          {TILES.slice(2).map((tile) => (
            <Reveal
              key={tile.key}
              as="article"
              className={`vibe__tile vibe__tile--${tile.key}`}
              delay={200}
              y={34}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                width={tile.width}
                height={tile.height}
                loading="lazy"
                decoding="async"
              />
              <span className="vibe__tag">{tile.tag}</span>
              <div className="vibe__overlay">
                <h3>{tile.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
