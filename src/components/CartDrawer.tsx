import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatRupiah, type EcoProduct } from '../data/content';
import {
  BambooCutleryPlate,
  InsulatedBottleTotePlate,
  SafeImage,
} from './ZeroWastePlates';

export interface CartItem {
  product: EcoProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  whatsapp: string;
  address: string;
  totalAmount: number;
  totalItems: number;
  totalCo2Saved: number;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState<'cart' | 'form' | 'whatsapp' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedWa, setCopiedWa] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCo2Year = items.reduce(
    (sum, item) => sum + item.product.co2SavedPerYearKg * item.quantity,
    0
  );
  const freeShippingThreshold = 350000;
  const shippingCost = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 18000;
  const grandTotal = subtotal + shippingCost;

  const whatsappMessage = [
    'Halo Tim BumiLestari, saya ingin memesan produk hijau berikut:',
    '',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.product.name} (${item.quantity}x) — ${formatRupiah(
          item.product.price * item.quantity
        )}`
    ),
    '',
    `Subtotal: ${formatRupiah(subtotal)}`,
    `Ongkir (kemasan bebas plastik): ${shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}`,
    `Total: ${formatRupiah(grandTotal)}`,
    '',
    'Mohon info ketersediaan dan instruksi pembayaran. Terima kasih!',
  ].join('\n');

  const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMessage)}`;

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedWa = whatsapp.trim();
    const trimmedAddr = address.trim();

    if (trimmedName.length < 2) {
      setFormError('Mohon masukkan nama lengkap penerima.');
      return;
    }
    if (!/^[0-9+\-\s]{9,16}$/.test(trimmedWa)) {
      setFormError('Mohon masukkan nomor WhatsApp yang valid (minimal 9 digit).');
      return;
    }
    if (trimmedAddr.length < 8) {
      setFormError('Mohon lengkapi alamat pengiriman beserta kota Anda.');
      return;
    }

    setFormError('');
    const orderNumber = `BL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber,
      customerName: trimmedName,
      whatsapp: trimmedWa,
      address: trimmedAddr,
      totalAmount: grandTotal,
      totalItems,
      totalCo2Saved: totalCo2Year,
    });
    onClearCart();
    setCheckoutMode('confirmed');
  };

  const handleCopyWa = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopiedWa(true);
      window.setTimeout(() => setCopiedWa(false), 1800);
    } catch {
      setCopiedWa(false);
    }
  };

  const handleCloseDrawer = () => {
    if (checkoutMode === 'confirmed') {
      setCheckoutMode('cart');
      setConfirmation(null);
      setCustomerName('');
      setWhatsapp('');
      setAddress('');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#132F23]/60 backdrop-blur-xs"
      onClick={handleCloseDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja BumiLestari"
    >
      <aside
        className="w-full max-w-md bg-[#F8F9FA] h-full flex flex-col shadow-2xl border-l border-[#1B4332]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1B4332]/10 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1B4332]">
              {checkoutMode === 'confirmed'
                ? 'Pesanan Terkonfirmasi'
                : checkoutMode === 'form'
                  ? 'Konfirmasi Pesanan'
                  : checkoutMode === 'whatsapp'
                    ? 'Pesan via WhatsApp'
                    : `Keranjang Belanja (${totalItems})`}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Tutup keranjang"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#1B4332]/70 hover:text-[#1B4332] hover:bg-[#F4F1DE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutMode === 'confirmed' && confirmation ? (
            <div className="space-y-6 py-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] text-[#1B4332] flex items-center justify-center">
                <Check className="w-6 h-6 text-[#2D6A4F]" />
              </div>

              <div>
                <p className="font-mono tabular-nums text-xs font-semibold text-[#2D6A4F] mb-1">
                  No. Pesanan {confirmation.orderNumber}
                </p>
                <h3 className="text-2xl font-bold text-[#1B4332] mb-2">
                  Terima kasih, {confirmation.customerName}!
                </h3>
                <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                  Pesanan Anda telah dicatat. Tim BumiLestari akan segera menghubungi WhatsApp{' '}
                  <span className="font-mono font-medium text-[#1B4332]">
                    {confirmation.whatsapp}
                  </span>{' '}
                  untuk konfirmasi pengiriman bebas plastik.
                </p>
              </div>

              <div className="rounded-xl bg-[#F4F1DE] p-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#1B4332]/70">Jumlah Item</span>
                  <span className="font-mono tabular-nums font-semibold text-[#1B4332]">
                    {confirmation.totalItems} produk
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1B4332]/70">Total Pembayaran</span>
                  <span className="font-mono tabular-nums font-semibold text-[#1B4332]">
                    {formatRupiah(confirmation.totalAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1B4332]/70">Alamat Pengiriman</span>
                  <span className="text-right text-[#1B4332] max-w-[200px]">
                    {confirmation.address}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-[#1B4332]/12 flex justify-between text-xs font-medium text-[#2D6A4F]">
                  <span>Estimasi Kontribusi Hijau</span>
                  <span className="font-mono tabular-nums">
                    -{confirmation.totalCo2Saved} kg CO₂/tahun
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-3 rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold hover:bg-[#132F23] transition-colors cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#F4F1DE] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#2D6A4F]" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1B4332] mb-2">
                Keranjang Anda Masih Kosong
              </h3>
              <p className="text-sm text-[#1B4332]/70 max-w-xs mb-6 leading-relaxed">
                Tambahkan lampu LED pintar, perangkat surya, atau perlengkapan minim sampah dari katalog untuk mulai berbelanja.
              </p>
              <a
                href="#katalog"
                onClick={handleCloseDrawer}
                className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold hover:bg-[#132F23] transition-colors"
              >
                Jelajahi Katalog Produk
              </a>
            </div>
          ) : checkoutMode === 'form' ? (
            <form id="checkout-confirm-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutMode('cart')}
                className="text-xs font-medium text-[#2D6A4F] hover:underline cursor-pointer"
              >
                ← Kembali ke daftar keranjang
              </button>

              <div>
                <label
                  htmlFor="buyer-name"
                  className="block text-xs font-semibold text-[#1B4332] mb-1.5"
                >
                  Nama Lengkap Penerima
                </label>
                <input
                  id="buyer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B4332]/20 bg-white text-sm text-[#1B4332]"
                />
              </div>

              <div>
                <label
                  htmlFor="buyer-wa"
                  className="block text-xs font-semibold text-[#1B4332] mb-1.5"
                >
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="buyer-wa"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="0812-3456-7890"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B4332]/20 bg-white text-sm text-[#1B4332] font-mono"
                />
              </div>

              <div>
                <label
                  htmlFor="buyer-address"
                  className="block text-xs font-semibold text-[#1B4332] mb-1.5"
                >
                  Alamat Lengkap &amp; Kota
                </label>
                <textarea
                  id="buyer-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Jl. Kemang Raya No. 12, Jakarta Selatan 12730"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B4332]/20 bg-white text-sm text-[#1B4332]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 px-3 py-2 rounded-lg">
                  {formError}
                </p>
              )}

              <div className="rounded-xl bg-[#F4F1DE] p-4 space-y-1.5 text-xs">
                <p className="font-semibold text-[#1B4332]">Ringkasan Pengiriman Hijau</p>
                <p className="text-[#1B4332]/75 leading-relaxed">
                  {totalItems} item · Total{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1B4332]">
                    {formatRupiah(grandTotal)}
                  </span>{' '}
                  · Kemasan kardus daur ulang bebas plastik.
                </p>
              </div>
            </form>
          ) : checkoutMode === 'whatsapp' ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutMode('cart')}
                className="text-xs font-medium text-[#2D6A4F] hover:underline cursor-pointer"
              >
                ← Kembali ke daftar keranjang
              </button>

              <p className="text-sm text-[#1B4332]/80 leading-relaxed">
                Pratinjau pesan otomatis untuk pemesanan cepat lewat WhatsApp resmi BumiLestari:
              </p>

              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed bg-white border border-[#1B4332]/15 rounded-xl p-4 text-[#1B4332]">
                {whatsappMessage}
              </pre>

              <div className="flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold hover:bg-[#132F23] transition-colors"
                >
                  <span>Lanjutkan ke WhatsApp</span>
                  <ExternalLink className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyWa}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#1B4332]/20 bg-white text-[#1B4332] text-sm font-medium hover:bg-[#F4F1DE] transition-colors cursor-pointer"
                >
                  {copiedWa ? (
                    <>
                      <Check className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                      <span>Teks Pesanan Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Salin Teks Pesanan</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Green Impact Banner for Cart */}
              <div className="rounded-xl bg-[#E8F5EE] border border-[#52B788]/30 px-4 py-3 text-xs text-[#1B4332] flex items-center justify-between gap-2">
                <span>Potensi pengurangan emisi keranjang ini:</span>
                <span className="font-mono tabular-nums font-bold text-[#2D6A4F] whitespace-nowrap">
                  -{totalCo2Year} kg CO₂/thn
                </span>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#1B4332]/10">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="py-4 flex gap-3.5">
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#ECE9DF] border border-[#1B4332]/10 shrink-0">
                      {product.image ? (
                        <SafeImage
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : product.plateType === 'bamboo-cutlery' ? (
                        <BambooCutleryPlate />
                      ) : (
                        <InsulatedBottleTotePlate />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1B4332] leading-snug">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Hapus ${product.name}`}
                          className="text-[#1B4332]/45 hover:text-red-700 p-1 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="font-mono tabular-nums text-xs font-semibold text-[#2D6A4F] mt-1">
                        {formatRupiah(product.price)}
                      </p>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center border border-[#1B4332]/15 rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Kurangi jumlah ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1B4332] hover:bg-[#F4F1DE] rounded-l-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono tabular-nums text-xs font-semibold text-[#1B4332]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Tambah jumlah ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1B4332] hover:bg-[#F4F1DE] rounded-r-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono tabular-nums text-sm font-bold text-[#1B4332]">
                          {formatRupiah(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky Footer Summary & Checkout Actions */}
        {items.length > 0 && checkoutMode !== 'confirmed' && (
          <div className="border-t border-[#1B4332]/12 bg-white px-6 py-4 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1B4332]/70">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#1B4332]/70">
                <span>Ongkir Bebas Plastik</span>
                <span className="font-mono tabular-nums text-[#2D6A4F]">
                  {shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}
                </span>
              </div>
              {shippingCost > 0 && (
                <p className="text-[11px] text-[#1B4332]/60">
                  Tambah {formatRupiah(freeShippingThreshold - subtotal)} lagi untuk gratis ongkir.
                </p>
              )}
              <div className="flex justify-between pt-2 border-t border-[#1B4332]/10 font-bold text-[#1B4332]">
                <span>Total</span>
                <span className="font-mono tabular-nums text-base">
                  {formatRupiah(grandTotal)}
                </span>
              </div>
            </div>

            {checkoutMode === 'cart' && (
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutMode('form')}
                  className="w-full py-3 min-h-[44px] rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold hover:bg-[#132F23] transition-colors cursor-pointer"
                >
                  Checkout Sekarang
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutMode('whatsapp')}
                  className="w-full py-2.5 min-h-[42px] rounded-xl bg-[#F4F1DE] text-[#1B4332] border border-[#1B4332]/15 text-sm font-semibold hover:bg-[#E9E4CB] transition-colors cursor-pointer"
                >
                  Pesan Cepat via WhatsApp
                </button>
              </div>
            )}

            {checkoutMode === 'form' && (
              <button
                type="submit"
                form="checkout-confirm-form"
                className="w-full py-3 min-h-[44px] rounded-xl bg-[#FFB703] text-[#1B4332] text-sm font-bold hover:bg-[#E5A400] transition-colors cursor-pointer"
              >
                Konfirmasi Pesanan ({formatRupiah(grandTotal)})
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
