import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Lock,
} from 'lucide-react';
import Reveal from './Reveal.jsx';
import {
  OPENING_DATE_LABEL,
  OPENING_DAYS_LABEL,
  OPENING_SHORT_LABEL,
  OPENING_TIMESTAMP,
  OPENING_TIME_LABEL,
  OPENING_TIME_RANGE_LABEL,
  WAITLIST_STORAGE_KEY,
} from '../data/opening.js';
import './Opening.css';

const COFFEE_OPTIONS = [
  'Senja Latte',
  'Golden Hour Cold Brew',
  'Es Kopi Senja',
  'Manual Brew',
  'Semuanya, aku penyuka kopi',
];

const PERKS = [
  'Undangan soft opening untuk 100 tamu pertama',
  'Free upgrade Signature Latte di hari pembukaan',
  'Bocoran menu rahasia edisi senja',
];

const EMPTY_FORM = {
  name: '',
  email: '',
  coffee: COFFEE_OPTIONS[0],
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getTimeLeft() {
  const distance = OPENING_TIMESTAMP - Date.now();

  if (distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }

  const totalSeconds = Math.floor(distance / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    ended: false,
  };
}

/* Live open/closed status in WIB (Asia/Jakarta) once the opening date has passed */
function getOpenStatus(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (type) => parts.find((part) => part.type === type)?.value ?? '';
  const day = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const opensAt = 15 * 60;
  const closesAt = 23 * 60;

  if (day === 'Mon') {
    return { open: false, title: 'Tutup hari ini', detail: 'Kami buka lagi Selasa pukul 15.00 WIB.' };
  }

  if (minutes >= opensAt && minutes < closesAt) {
    return { open: true, title: 'Buka sekarang', detail: 'Sampai pukul 23.00 WIB — mampir, ya.' };
  }

  if (minutes < opensAt) {
    return { open: false, title: 'Belum buka', detail: 'Hari ini buka pukul 15.00 WIB.' };
  }

  return {
    open: false,
    title: 'Sudah tutup',
    detail: day === 'Sun' ? 'Kami buka lagi Selasa pukul 15.00 WIB.' : 'Kami buka lagi besok pukul 15.00 WIB.',
  };
}

function validate(values) {
  const nextErrors = {};

  if (values.name.trim().length < 2) {
    nextErrors.name = 'Nama minimal 2 karakter.';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    nextErrors.email = 'Masukkan alamat email yang valid, ya.';
  }

  return nextErrors;
}

function readWaitlist() {
  try {
    const raw = window.localStorage.getItem(WAITLIST_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWaitlist(list) {
  try {
    window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* Penyimpanan lokal tidak tersedia — pendaftaran tetap ditampilkan sukses. */
  }
}

export default function Opening() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [entry, setEntry] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const submitTimer = useRef(null);

  /* Live countdown */
  useEffect(() => {
    const interval = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  /* Restore a previous registration from this browser */
  useEffect(() => {
    const list = readWaitlist();
    const lastEntry = list[list.length - 1];
    if (lastEntry && typeof lastEntry.email === 'string') {
      setEntry(lastEntry);
      setStatus('success');
    }

    return () => window.clearTimeout(submitTimer.current);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      return;
    }

    setStatus('submitting');

    submitTimer.current = window.setTimeout(() => {
      const list = readWaitlist();
      const email = form.email.trim().toLowerCase();
      const existing = list.find((item) => item.email === email);

      /* Email yang sama tidak mendapat nomor antrean ganda */
      if (existing) {
        setEntry(existing);
        setStatus('success');
        setForm(EMPTY_FORM);
        return;
      }

      const newEntry = {
        name: form.name.trim(),
        email,
        coffee: form.coffee,
        queue: list.length + 1,
        joinedAt: new Date().toISOString(),
      };

      saveWaitlist([...list, newEntry]);
      setEntry(newEntry);
      setStatus('success');
      setForm(EMPTY_FORM);
    }, 850);
  };

  const handleReset = () => {
    setEntry(null);
    setStatus('idle');
    setErrors({});
    setForm(EMPTY_FORM);
    window.setTimeout(() => nameRef.current?.focus(), 80);
  };

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  const firstName = entry ? entry.name.split(/\s+/)[0] : '';
  const openStatus = getOpenStatus();

  return (
    <section id="waitlist" className="opening section" aria-labelledby="opening-title">
      <div className="opening__bg" aria-hidden="true" />
      <div className="opening__sun" aria-hidden="true" />
      <div className="opening__rings" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="container opening__container">
        <div className="opening__copy">
          <Reveal>
            <span className="eyebrow eyebrow--light">Menuju Pembukaan</span>
            <h2 id="opening-title" className="section-title section-title--light opening__title">
              Jadi yang pertama menyeruput <em>senja.</em>
            </h2>
          </Reveal>

          <Reveal delay={90}>
            <p className="opening__lead">
              Kami sedang menyiapkan tempat kecil ini dengan hati-hati. Tinggalkan
              kontakmu, dan kami akan mengabarimu lebih dulu—sebelum pintu kami terbuka
              untuk umum.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <ul className="opening__perks" aria-label="Keuntungan bergabung di waitlist">
              {PERKS.map((perk) => (
                <li key={perk}>
                  <span className="opening__perk-icon" aria-hidden="true">
                    <Check size={14} strokeWidth={2.8} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={210} className="opening__countdown-wrap">
            {timeLeft.ended ? (
              <>
                <p className="opening__countdown-label">
                  <CalendarDays size={15} strokeWidth={2} aria-hidden="true" />
                  Jam operasional Senja Kopi
                </p>
                <div
                  className={`opening__open ${openStatus.open ? 'is-open' : ''}`}
                  role="status"
                  aria-live="polite"
                >
                  <span className="opening__open-dot" aria-hidden="true" />
                  <span className="opening__open-copy">
                    <strong>{openStatus.title}</strong>
                    <span>{openStatus.detail}</span>
                  </span>
                  <span className="opening__open-hours">
                    <span>{OPENING_DAYS_LABEL}</span>
                    <strong>{OPENING_TIME_RANGE_LABEL}</strong>
                  </span>
                </div>
              </>
            ) : (
              <>
                <p className="opening__countdown-label">
                  <CalendarDays size={15} strokeWidth={2} aria-hidden="true" />
                  Soft opening · {OPENING_DATE_LABEL} · {OPENING_TIME_LABEL}
                </p>
                <div
                  className="countdown"
                  role="timer"
                  aria-label={`Hitung mundur menuju pembukaan: ${timeLeft.days} hari, ${timeLeft.hours} jam, ${timeLeft.minutes} menit`}
                >
                  {units.map((unit) => (
                    <div className="countdown__unit" key={unit.label}>
                      <strong>{String(unit.value).padStart(2, '0')}</strong>
                      <span>{unit.label}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Reveal>
        </div>

        <Reveal className="waitlist" delay={160} y={36}>
          {status === 'success' && entry ? (
            <div className="waitlist__success" role="status" aria-live="polite">
              <span className="waitlist__success-icon" aria-hidden="true">
                <Check size={28} strokeWidth={2.6} />
              </span>
              <span className="waitlist__kicker">Undangan tercatat</span>
              <h3 className="waitlist__success-title">
                Terima kasih, {firstName}!
                <em>Sampai jumpa di ujung senja.</em>
              </h3>
              <p className="waitlist__success-text">
                Kabar pembukaan akan kami kirim ke <strong>{entry.email}</strong>. Kamu
                berada di urutan{' '}
                <strong>#{String(entry.queue).padStart(3, '0')}</strong> antrean.
              </p>

              <dl className="waitlist__ticket">
                <div>
                  <dt>Soft Opening</dt>
                  <dd>{OPENING_SHORT_LABEL}</dd>
                </div>
                <div>
                  <dt>Pukul</dt>
                  <dd>{OPENING_TIME_LABEL}</dd>
                </div>
                <div>
                  <dt>Lokasi</dt>
                  <dd>Bintaro</dd>
                </div>
              </dl>

              <button type="button" className="waitlist__again" onClick={handleReset}>
                Daftar dengan email lain
                <ArrowRight size={15} strokeWidth={2.3} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              <div className="waitlist__head">
                <span className="eyebrow">Waitlist</span>
                <h3 className="waitlist__title">Amankan kursimu.</h3>
                <p className="waitlist__sub">
                  Gratis, tanpa biaya apa pun. Cukup isi tiga hal di bawah ini.
                </p>
              </div>

              <form
                className="waitlist__form"
                onSubmit={handleSubmit}
                noValidate
                aria-busy={status === 'submitting'}
              >
                <div className="field">
                  <label htmlFor="waitlist-name">Nama lengkap</label>
                  <input
                    ref={nameRef}
                    id="waitlist-name"
                    name="name"
                    type="text"
                    placeholder="Mis. Ayu Lestari"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'waitlist-name-error' : undefined}
                  />
                  {errors.name && (
                    <p className="field__error" id="waitlist-name-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="waitlist-email">Email</label>
                  <input
                    ref={emailRef}
                    id="waitlist-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    placeholder="nama@email.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'waitlist-email-error' : undefined}
                  />
                  {errors.email && (
                    <p className="field__error" id="waitlist-email-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="waitlist-coffee">
                    Kopi favoritmu <span>pilih satu</span>
                  </label>
                  <div className="field__select">
                    <select
                      id="waitlist-coffee"
                      name="coffee"
                      value={form.coffee}
                      onChange={handleChange}
                    >
                      {COFFEE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={17} strokeWidth={2} aria-hidden="true" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn--dark btn--block waitlist__submit"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="waitlist__spinner" aria-hidden="true" />
                      Menyiapkan kursimu...
                    </>
                  ) : (
                    <>
                      Daftar Waitlist
                      <ArrowRight size={18} strokeWidth={2.4} aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="waitlist__privacy">
                  <Lock size={13} strokeWidth={2.1} aria-hidden="true" />
                  Tanpa spam. Kami hanya mengirim kabar saat pintu Senja Kopi terbuka.
                </p>
              </form>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
