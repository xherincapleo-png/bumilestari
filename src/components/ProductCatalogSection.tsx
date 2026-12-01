import { useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import {
  ECO_PRODUCTS,
  formatRupiah,
  type EcoProduct,
  type ProductCategory,
} from '../data/content';
import {
  BambooCutleryPlate,
  InsulatedBottleTotePlate,
  SafeImage,
} from './ZeroWastePlates';

interface ProductCatalogSectionProps {
  activeFilter: ProductCategory;
  onFilterChange: (category: ProductCategory) => void;
  onAddToCart: (product: EcoProduct) => void;
  cartQuantities: Record<string, number>;
  onOpenCart: () => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Semua Produk' },
  { id: 'greentech', label: 'Hemat Energi & Green Tech' },
  { id: 'zerowaste', label: 'Minim Sampah (Zero Waste)' },
];

export function ProductCatalogSection({
  activeFilter,
  onFilterChange,
  onAddToCart,
  cartQuantities,
  onOpenCart,
}: ProductCatalogSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts =
    activeFilter === 'all'
      ? ECO_PRODUCTS
      : ECO_PRODUCTS.filter((item) => item.category === activeFilter);

  const handleAdd = (product: EcoProduct) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1100);
  };

  return (
    <section
      id="katalog"
      className="scroll-mt-20 py-16 lg:py-24 bg-[#F4F1DE]/45 border-b border-[#1B4332]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2D6A4F] mb-2">
              Bagian 03 · Katalog Produk Ramah Lingkungan &amp; Hemat Energi
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Perangkat Terkurasi untuk Rumah Lebih Hijau
            </h2>
            <p className="text-base text-[#1B4332]/75 leading-relaxed">
              Setiap produk dipilih berdasarkan ketahanan jangka panjang, efisiensi daya nyata, dan kontribusinya dalam menekan limbah plastik rumah tangga.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-white border border-[#1B4332]/12 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              const count =
                tab.id === 'all'
                  ? ECO_PRODUCTS.length
                  : ECO_PRODUCTS.filter((p) => p.category === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4332] text-[#F8F9FA]'
                      : 'text-[#1B4332]/75 hover:text-[#1B4332] hover:bg-[#F4F1DE]/60'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="font-mono tabular-nums opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => {
            const qtyInCart = cartQuantities[product.id] || 0;
            const justAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-[#F8F9FA] rounded-2xl border border-[#1B4332]/12 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#52B788]/70"
              >
                {/* Uniform 4:3 Product Media Surface */}
                <div className="relative aspect-[4/3] w-full bg-[#ECE9DF] overflow-hidden border-b border-[#1B4332]/8">
                  {product.image ? (
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : product.plateType === 'bamboo-cutlery' ? (
                    <BambooCutleryPlate className="transition-transform duration-300 group-hover:scale-[1.03]" />
                  ) : (
                    <InsulatedBottleTotePlate className="transition-transform duration-300 group-hover:scale-[1.03]" />
                  )}
                </div>

                {/* Uniform Card Content & Baseline-Aligned Price/CTA */}
                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#2D6A4F] font-medium mb-2">
                      <span>{product.categoryLabel}</span>
                      <span className="font-mono tabular-nums text-[#1B4332]/65">
                        -{product.co2SavedPerYearKg} kg CO₂/thn
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#1B4332] leading-snug mb-1">
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#1B4332]/60 mb-3">{product.specLabel}</p>

                    <p className="text-sm text-[#1B4332]/75 leading-relaxed mb-5">
                      {product.envBenefit}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1B4332]/10 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono tabular-nums text-lg font-bold text-[#1B4332]">
                        {formatRupiah(product.price)}
                      </span>
                      {qtyInCart > 0 && (
                        <button
                          type="button"
                          onClick={onOpenCart}
                          className="text-xs font-medium text-[#2D6A4F] hover:underline cursor-pointer"
                        >
                          {qtyInCart} di keranjang
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        justAdded
                          ? 'bg-[#52B788] text-[#132F23]'
                          : 'bg-[#1B4332] text-[#F8F9FA] hover:bg-[#132F23]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Ditambahkan ke Keranjang</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
                          <span>Tambah ke Keranjang</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet Ecological Shipping Note */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#1B4332]/75">
          <span>
            Seluruh pesanan dikirim menggunakan kemasan kardus daur ulang bebas bubble wrap plastik.
          </span>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1B4332] hover:text-[#2D6A4F] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#52B788]" aria-hidden="true" />
            <span>Buka Keranjang Belanja</span>
          </button>
        </div>
      </div>
    </section>
  );
}
