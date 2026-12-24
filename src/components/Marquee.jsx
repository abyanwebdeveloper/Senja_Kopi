import { Sun } from 'lucide-react';
import './Marquee.css';

const ITEMS = [
  'Single Origin',
  'Manual Brew',
  'Cold Brew 18 Jam',
  'Signature Latte',
  'Pastry Harian',
  'Slow Bar',
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {ITEMS.map((item, index) => (
        <span className="marquee__item" key={`${item}-${index}`}>
          <span>
            {index % 2 === 1 ? <em>{item}</em> : item}
          </span>
          <Sun size={22} strokeWidth={1.7} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Yang kami sajikan di Senja Kopi">
      <div className="marquee__track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}
