# Senja Kopi

Website promosi untuk **Senja Kopi** — kafe kopi Nusantara yang segera hadir di Bintaro, Tangerang Selatan. Tagline: *“Secangkir kopi, langit yang melambat.”*

Dibangun dengan **JavaScript penuh (React 19 + Vite)** — seluruh antarmuka, animasi, modal, filter menu, keranjang & pemesanan, dan waitlist berjalan di JavaScript. Tanpa backend — data keranjang, pesanan, dan waitlist disimpan di `localStorage` browser.

---

## Menjalankan Proyek

Butuh Node.js 20+ dan npm.

```bash
npm install        # pasang dependensi
npm run dev        # jalankan server pengembangan (http://localhost:5173)
npm run build      # build produksi ke folder dist/
npm run preview    # pratinjau hasil build (http://localhost:4173)
```

---

## Fitur

- **Hero sinematik** — headline besar, foto signature latte dalam arsitektur arch dengan oranye senja, rotating seal, kartu Signature Latte mengambang, dan horizon SVG di kaki section.
- **Navbar pintar** — berubah menjadi pill kaca saat halaman di-scroll, scroll-spy untuk menandai section aktif, drawer mobile dengan scroll lock, focus trap (Tab tetap di dalam header), dan tombol tutup via Escape yang mengembalikan fokus ke tombol menu.
- **Marquee** — pita berjalan berisi nilai brand (biji lokal, diseduh perlahan, dst.) dengan animasi yang dimatikan saat `prefers-reduced-motion`.
- **Cerita Kami** — kolase foto, tiga pilar (Biji Lokal, Seduh Perlahan, Ruang untuk Melambat), dan kutipan.
- **Menu Andalan** — 9 item dalam kartu gelap; filter kategori `Semua / Signature / Espresso / Manual Brew / Pendamping`; tombol **+ Tambah** langsung memasukkan menu ke keranjang, dan klik kartu membuka **modal detail** (focus trap, Escape, klik di luar, scroll lock) dengan tombol **Tambah ke Keranjang** serta tautan pengingat pembukaan. Ikon pada kartu memakai `aria-hidden` karena seluruh kartu dapat diklik.
- **Keranjang & Pemesanan** — tombol keranjang di navbar (dengan badge jumlah item, juga di drawer mobile) membuka drawer keranjang dari kanan; item bisa ditambah/dikurangi (maks. 20 per menu) atau dihapus; subtotal dihitung otomatis. Alur pemesanan 3 langkah: **Keranjang → Data Pesanan → Tiket Pesanan**. Data pesanan memvalidasi nama dan nomor WhatsApp, pilihan penyajian *Minum di tempat / Dibungkus*, serta catatan opsional. Setelah dikirim, muncul nomor pesanan unik (format `SK-YYMMDD-XXX`) dan tiket berisi rincian; tombol kirim membuka WhatsApp resmi bila `ORDER_WHATSAPP_NUMBER` diisi, atau fallback ke email `ORDER_EMAIL` (`mailto:`). Keranjang disimpan di `localStorage` (`senja-kopi-cart`, tersinkron antar-tab) dan riwayat pesanan di `senja-kopi-orders`. Toast “ditambahkan ke keranjang” muncul dengan tautan cepat ke keranjang. Drawer memiliki focus trap, Escape, scroll lock, dan pengembalian fokus; toast memakai `aria-live="polite"` dan bisa ditutup manual.
- **Suasana** — bento grid empat foto (interior, sunset, cheers, kopi) dengan caption.
- **Menuju Pembukaan** — countdown real-time ke **Jumat, 1 Mei 2026 pukul 16.00 WIB** (`2026-05-01T16:00:00+07:00`); setelah lewat, countdown diganti kartu status **Buka sekarang / Belum buka / Sudah tutup** yang dihitung real-time dari jam WIB (`Asia/Jakarta`, Selasa–Minggu 15.00–23.00, Senin tutup).
- **Waitlist (demo front-end)** — form dengan validasi nama (min. 2 karakter), email, dan pilihan kopi favorit; status memuat; tiket sukses bernomor antrean mulai `#001`; email yang sama tidak mendapat nomor ganda (mengembalikan tiket yang sudah ada); data tersimpan di `localStorage` dengan key `senja-kopi-waitlist` (array `{ name, email, coffee, queue, joinedAt }`); tiket tetap tampil setelah reload dan tersedia tombol untuk mendaftar lagi.
- **Kunjungi Kami & FAQ** — kartu lokasi gelap dengan peta ilustrasi SVG, info alamat/jam/soft opening/email, serta accordion FAQ (satu panel terbuka, `aria-expanded`, animasi `grid-template-rows`).
- **Footer** — wordmark raksasa bergaya outline, tautan navigasi, kontak, dan informasi hak cipta.
- **Identitas web profesional** — favicon SVG + ikon PNG 192/512 + apple-touch-icon, `site.webmanifest` (PWA), gambar berbagi `og-cover.jpg` 1200×630, canonical, Open Graph + Twitter Card lengkap, JSON-LD `CafeOrCoffeeShop` dan `FAQPage`, `sitemap.xml`, serta `robots.txt` dengan Sitemap.
- **Lainnya** — scroll progress bar, tombol kembali ke atas, skip link, animasi reveal saat scroll (dengan fallback untuk reduced motion), error boundary dengan tampilan ramah bila terjadi galat runtime, font lokal (Fraunces & Manrope via Fontsource).

---

## Struktur Proyek

```
senja-kopi/
├── index.html                 # root, meta SEO/OG, JSON-LD, preload hero
├── public/
│   ├── favicon.svg
│   ├── icon-192.png, icon-512.png, apple-touch-icon.png
│   ├── og-cover.jpg            # gambar Open Graph 1200×630
│   ├── site.webmanifest        # manifest PWA
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/                # 15 foto .webp yang diunduh dari Unsplash
├── src/
│   ├── main.jsx               # entry: impor font & global.css, render <App/> dalam ErrorBoundary
│   ├── App.jsx                # susunan section, scroll progress, tombol ke atas
│   ├── context/
│   │   └── CartContext.jsx    # state keranjang, persistensi localStorage, toast, open/close drawer
│   ├── data/
│   │   ├── menu.js            # 9 menu, kategori, formatRupiah()
│   │   ├── opening.js         # tanggal & label soft opening, jam buka, storage key
│   │   └── order.js           # storage key keranjang/pesanan, email & nomor WhatsApp tujuan, kode pesanan
│   ├── styles/
│   │   └── global.css         # token desain, reset, tipografi, utilitas, keyframes
│   └── components/
│       ├── BrandMark.jsx      # logo SVG baru (badge senja COFFEE / SENJA)
│       ├── ErrorBoundary.jsx  # fallback ramah bila terjadi galat runtime
│       ├── Reveal.jsx
│       ├── Navbar.jsx / .css
│       ├── Hero.jsx / .css
│       ├── Marquee.jsx / .css
│       ├── About.jsx / .css
│       ├── Menu.jsx / .css
│       ├── MenuModal.jsx
│       ├── CartDrawer.jsx / .css  # drawer keranjang, checkout 3 langkah, tiket pesanan
│       ├── CartToast.jsx      # notifikasi item ditambahkan
│       ├── Vibe.jsx / .css
│       ├── Opening.jsx / .css
│       ├── Visit.jsx / .css     # kartu lokasi + FAQ
│       ├── Footer.jsx / .css
└── package.json
```

Urutan section di halaman: **Hero (gelap)** → Marquee (amber) → Cerita Kami (krem) → Menu (gelap) → Suasana (krem) → Menuju Pembukaan (gradien senja) → Kunjungi/FAQ (krem) → Footer (gelap).

---

## Data Brand & Catatan Placeholder

| Data | Nilai saat ini | Status |
| --- | --- | --- |
| Nama & tagline | Senja Kopi — “Secangkir kopi, langit yang melambat.” | final |
| Soft opening | Jumat, 1 Mei 2026, 16.00 WIB | rencana, mudah diubah di `src/data/opening.js` |
| Jam buka | Selasa–Minggu 15.00–23.00 WIB, Senin tutup | rencana |
| Lokasi | Bintaro, Tangerang Selatan | **placeholder** — alamat lengkap belum ada |
| Email | `halo@senjakopi.id` | **placeholder** |
| Instagram | `@senjakopi.id` (tautan ke instagram.com) | **placeholder** |
| Peta | Ilustrasi SVG, bukan peta asli | **placeholder** |
| Harga menu | Rp 28.000 – Rp 42.000 | contoh |

Hal yang perlu diganti saat data resmi tersedia:

1. **Tanggal pembukaan & label** — `OPENING_ISO`, `OPENING_DATE_LABEL`, `OPENING_TIME_LABEL`, `OPENING_SHORT_LABEL`, `OPENING_MONTH_LABEL`, `OPENING_DAYS_LABEL`, `OPENING_TIME_RANGE_LABEL` di `src/data/opening.js`; perbarui juga teks statis di `About.jsx`/`index.html` (JSON-LD `FAQPage`, meta OG) bila perlu.
2. **Domain** — seluruh URL absolut (`https://senjakopi.id/`) ada di `index.html` (canonical, OG/Twitter, JSON-LD), `public/robots.txt`, dan `public/sitemap.xml`. Ganti saat domain final sudah pasti.
3. **Alamat, email, Instagram, WhatsApp** — ada di `Visit.jsx`, `Footer.jsx`, dan `index.html`.
4. **Peta asli** — ganti SVG ilustrasi di `.visit__map` (`Visit.jsx`) dengan embed peta.
5. **Menu, harga, foto, deskripsi** — `src/data/menu.js` dan `public/images/`.
6. **Waitlist** — saat ini hanya `localStorage` (tidak ada pengiriman data ke server). Untuk produksi, sambungkan handler submit di `Opening.jsx` ke API/email marketing, dan tambahkan halaman kebijakan privasi bila diperlukan.
7. **Pesanan & kontak pemesanan** — atur `ORDER_WHATSAPP_NUMBER` (format `62812...` tanpa `+`) dan `ORDER_EMAIL` di `src/data/order.js`. Selama nomor WhatsApp masih kosong, tiket pesanan dikirim lewat email. Pesanan saat ini dicatat di perangkat pembeli (`localStorage`) dan diteruskan manual via WhatsApp/email — belum ada backend/dasbor pesanan.
8. **Link Instagram** — arahkan ke profil resmi.
9. **Aset brand** — bila logo/tagline berubah, perbarui `BrandMark.jsx`, `public/favicon.svg`, ikon PNG, dan `public/og-cover.jpg`.

---

## Aksesibilitas & Performa

- Skip link, landmark semantik (`header`, `main`, `section` berlabel, `footer`), heading berurutan, `aria-current` pada navigasi aktif.
- `:focus-visible` dengan warna kontras; modal menu, drawer mobile, serta drawer keranjang & toast memiliki focus trap, Escape, scroll lock, dan pengembalian fokus; nama aksesibel link selaras dengan teks yang terlihat (lolos audit axe-core).
- Teks sekunder di latar gelap memakai opacity ≥ 0.6 agar kontras tetap nyaman dibaca.
- `prefers-reduced-motion: reduce` mematikan animasi dekoratif, marquee, dan smooth scroll.
- Font dan seluruh gambar dilayani lokal dari bundel — tidak ada permintaan ke pihak ketiga saat runtime.
- Gambar memakai `loading="lazy"` (kecuali hero), `decoding="async"`, dan dimensi eksplisit untuk mengurangi layout shift; hero di-preload dengan `fetchpriority="high"`.
- Build Vite menargetkan `es2020` dengan minifikasi CSS `lightningcss`; terdapat `ErrorBoundary` agar galat runtime tidak membuat layar kosong.

---

## Kredit Foto

Semua foto berasal dari [Unsplash](https://unsplash.com) dan digunakan sesuai [Unsplash License](https://unsplash.com/license). Diunduh ulang sebagai `.webp` di `public/images/`:

| File | ID Foto Unsplash |
| --- | --- |
| `hero-coffee.webp` | `photo-1541167760496-1628856ab772` |
| `story-craft.webp` | biji kopi di cooling tray / grinder |
| `story-cups.webp` | dua cangkir kopi |
| `menu-senja-latte.webp` | latte art |
| `menu-golden-hour.webp` | iced coffee |
| `menu-es-kopi.webp` | es kopi susu |
| `menu-americano.webp` | americano |
| `menu-cappuccino.webp` | cappuccino |
| `menu-v60.webp` | pour-over V60 |
| `menu-gayo.webp` | biji kopi & portafilter (`photo-1497935586351-b67a49e012bf`) |
| `menu-croissant.webp` | butter croissant |
| `menu-cake.webp` | dark chocolate cake |
| `gallery-interior.webp` | interior kafe (`photo-1554118811-1e0d58224f24`) |
| `gallery-sunset.webp` | senja (`photo-1472120435266-53107fd0c44a`) |
| `gallery-cheers.webp` | bersulang kopi (`photo-1495474472287-4d71bcdd2085`) |

Ikon memakai [Lucide](https://lucide.dev) (lisensi ISC). Font [Fraunces](https://fonts.google.com/specimen/Fraunces) dan [Manrope](https://fonts.google.com/specimen/Manrope) berlisensi SIL Open Font License, dikemas lewat `@fontsource-variable`.

---

© 2026 Senja Kopi. Dibuat sebagai situs promosi prarilis.
