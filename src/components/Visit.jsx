import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import {
  OPENING_DATE_LABEL,
  OPENING_HOURS_LABEL,
  OPENING_TIME_LABEL,
} from '../data/opening.js';
import './Visit.css';

const INFO = [
  {
    icon: MapPin,
    title: 'Bintaro, Tangerang Selatan',
    text: 'Alamat lengkap diumumkan menjelang pembukaan.',
  },
  {
    icon: Clock,
    title: OPENING_HOURS_LABEL,
    text: 'Senin tutup, agar barista kami ikut beristirahat.',
  },
  {
    icon: CalendarDays,
    title: `Soft opening: ${OPENING_DATE_LABEL}`,
    text: `Pintu pertama kami buka pukul ${OPENING_TIME_LABEL}.`,
  },
  {
    icon: Mail,
    title: 'halo@senjakopi.id',
    text: 'Untuk kolaborasi, reservasi, dan acara privat.',
  },
];

const FAQS = [
  {
    question: 'Kapan Senja Kopi buka?',
    answer:
      `Kami berencana membuka pintu pada ${OPENING_DATE_LABEL} pukul ${OPENING_TIME_LABEL}. Teman-teman yang terdaftar di waitlist akan mendapat kabar lebih dulu.`,
  },
  {
    question: 'Di mana lokasi Senja Kopi?',
    answer:
      'Senja Kopi akan hadir di kawasan Bintaro, Tangerang Selatan. Alamat lengkap dan peta lokasi akan segera kami umumkan menjelang pembukaan.',
  },
  {
    question: 'Apakah ada pilihan non-kopi?',
    answer:
      'Ada. Kami menyiapkan cokelat panas dan teh herbal untuk menemani soremu. Meski begitu, kopi tetap menjadi bintang utama di Senja Kopi.',
  },
  {
    question: 'Apakah bisa reservasi atau mengadakan acara privat?',
    answer:
      'Tentu. Setelah pembukaan, kamu bisa menghubungi kami lewat email atau WhatsApp untuk reservasi meja, acara kecil, maupun kolaborasi.',
  },
  {
    question: 'Apa keuntungan ikut waitlist?',
    answer:
      'Kamu mendapat kabar pertama soal tanggal pembukaan, undangan soft opening untuk 100 tamu pertama, free upgrade Signature Latte, dan bocoran menu rahasia edisi senja.',
  },
];

export default function Visit() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="kunjungi" className="visit section" aria-labelledby="visit-title">
      <div className="container">
        <div className="visit__grid">
          <Reveal className="visit__card" y={34}>
            <div className="visit__map" aria-hidden="true">
              <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" focusable="false">
                <rect width="600" height="300" fill="#24150f" />
                <path
                  d="M-20 68 C 90 108 150 38 250 84 S 420 150 620 78"
                  fill="none"
                  stroke="#3b261c"
                  strokeWidth="24"
                />
                <path
                  d="M-20 214 C 110 172 220 242 330 206 S 520 190 640 222"
                  fill="none"
                  stroke="#3b261c"
                  strokeWidth="18"
                />
                <path
                  d="M132 -20 C 160 80 200 160 170 320"
                  fill="none"
                  stroke="#4a2e20"
                  strokeWidth="13"
                />
                <path
                  d="M442 -20 C 410 70 460 180 432 320"
                  fill="none"
                  stroke="#4a2e20"
                  strokeWidth="13"
                />
                <path
                  d="M-20 142 C 80 152 210 120 310 150 S 480 180 620 140"
                  fill="none"
                  stroke="#704a33"
                  strokeWidth="2.5"
                  strokeDasharray="8 9"
                />
                <circle cx="510" cy="66" r="54" fill="#3a3726" opacity="0.72" />
                <circle cx="82" cy="264" r="44" fill="#3a3726" opacity="0.55" />
                <circle cx="270" cy="248" r="26" fill="#3a3726" opacity="0.4" />
              </svg>

              <span className="visit__map-label">Bintaro · Tangerang Selatan</span>
              <span className="visit__pin">
                <MapPin size={22} strokeWidth={2.2} />
              </span>
              <span className="visit__map-note">Peta ilustrasi</span>
            </div>

            <div className="visit__body">
              <span className="eyebrow eyebrow--light">Kunjungi Kami</span>
              <h2 id="visit-title" className="visit__title">
                Satu tempat, banyak senja untuk <em>diceritakan.</em>
              </h2>

              <ul className="visit__info">
                {INFO.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <span className="visit__info-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.9} />
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="visit__faq">
            <Reveal>
              <span className="eyebrow">Tanya Jawab</span>
              <h2 className="section-title visit__faq-title">
                Masih penasaran? <em>Ini jawabannya.</em>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <div className="faq">
                {FAQS.map((item, index) => {
                  const isOpen = openIndex === index;
                  return (
                    <div className={`faq__item ${isOpen ? 'is-open' : ''}`} key={item.question}>
                      <h3>
                        <button
                          type="button"
                          className="faq__question"
                          id={`faq-button-${index}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => setOpenIndex(isOpen ? -1 : index)}
                        >
                          <span>{item.question}</span>
                          <span className="faq__icon" aria-hidden="true">
                            <Plus size={17} strokeWidth={2.2} />
                          </span>
                        </button>
                      </h3>
                      <div
                        className="faq__panel"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        aria-hidden={!isOpen}
                      >
                        <div className="faq__panel-inner">
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="visit__help">
                <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                <p>
                  Masih ada yang ingin ditanyakan? Sapa kami di{' '}
                  <a href="mailto:halo@senjakopi.id">halo@senjakopi.id</a>—kami senang
                  bercerita.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
