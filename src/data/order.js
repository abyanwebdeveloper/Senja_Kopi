export const CART_STORAGE_KEY = 'senja-kopi-cart';
export const ORDERS_STORAGE_KEY = 'senja-kopi-orders';

/* Email resmi untuk menerima ringkasan pesanan (fallback bila WhatsApp belum diatur). */
export const ORDER_EMAIL = 'halo@senjakopi.id';

/*
 * Isi nomor WhatsApp resmi (format internasional tanpa tanda +, mis. "6281234567890")
 * untuk mengaktifkan tombol "Kirim Pesanan via WhatsApp" di tiket pesanan.
 * Selama masih kosong, tiket pesanan dikirim lewat email di atas.
 */
export const ORDER_WHATSAPP_NUMBER = '';

/* Kode pesanan unik bergaya "SK-261224-4KQ" */
export function formatOrderCode(now = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  const date = `${String(now.getFullYear()).slice(-2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const suffix = Math.random().toString(36).replace(/[^a-z0-9]/gi, '').slice(0, 3).toUpperCase().padEnd(3, 'X');
  return `SK-${date}-${suffix}`;
}
