import { ArrowRight, ShoppingBag } from 'lucide-react';
import { CAMPAIGN_METRICS, HERO_IMAGE } from '../data/content';
import { SafeImage } from './ZeroWastePlates';

export function HeroSection() {
  return (
    <section id="beranda" className="bg-[#F8F9FA] border-b border-[#1B4332]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#2D6A4F] mb-4">
              <span>Kampanye Minim Sampah</span>
              <span aria-hidden="true">·</span>
              <span>Energi Terbarukan</span>
              <span aria-hidden="true">·</span>
              <span>Teknologi Hijau</span>
            </div>

            <h1
              className="font-bold tracking-tight text-[#1B4332] leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Rumah Hemat Energi, Hidup Lebih Ringan bagi Bumi.
            </h1>

            <p className="text-base sm:text-lg text-[#1B4332]/80 leading-relaxed max-w-xl mb-8">
              Mulai transisi nyata menuju gaya hidup minim sampah dan efisiensi listrik rumah tangga. Pelajari panduan praktis, hitung penghematan karbon rumah Anda, dan temukan perangkat teknologi hijau terkurasi.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#edukasi"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm sm:text-base font-semibold hover:bg-[#132F23] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Mulai Belajar</span>
                <ArrowRight className="w-4 h-4 text-[#FFB703]" aria-hidden="true" />
              </a>

              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-xl bg-[#F4F1DE] text-[#1B4332] border border-[#1B4332]/15 text-sm sm:text-base font-semibold hover:bg-[#E9E4CB] transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                <span>Belanja Produk Hijau</span>
              </a>
            </div>
          </div>

          {/* Right High-Resolution Architectural Eco-Home Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#1B4332]/10 bg-[#F4F1DE] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Rumah ramah lingkungan modern tropis dengan panel surya di atap dan taman hijau alami"
                fallbackTitle="Rumah Ramah Lingkungan & Panel Surya"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132F23]/85 via-[#132F23]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#FFB703] mb-1">
                  Model Rumah Surya Tropis · Efisiensi 62%
                </p>
                <p className="text-sm text-[#F8F9FA] leading-snug max-w-md">
                  Kombinasi panel surya atap, pencahayaan alami silang, dan pengelolaan sampah organik mandiri.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verified Campaign Proof Strip Below Hero */}
        <div className="mt-12 pt-8 border-t border-[#1B4332]/12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {CAMPAIGN_METRICS.map((item) => (
            <div key={item.value} className="flex flex-col gap-1">
              <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#1B4332]">
                {item.value}
              </span>
              <span className="text-sm text-[#1B4332]/75 leading-relaxed">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
