import { useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Masukkan format email yang benar, misal nama@domain.com.');
      return;
    }
    setNewsletterError('');
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#1B4332] text-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#F8F9FA]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="14" cy="14" r="13" fill="#132F23" stroke="#52B788" strokeWidth="1.5" />
                <path
                  d="M9 18.5C9 12.8 13.4 9 19.5 8.5C19 14.6 15.2 19 9.5 19"
                  fill="#52B788"
                />
                <circle cx="18.5" cy="9.5" r="2.6" fill="#FFB703" />
              </svg>
              <span>BumiLestari</span>
            </a>

            <p className="text-sm text-[#D8F3DC]/80 leading-relaxed max-w-sm">
              Platform kampanye dan edukasi lingkungan untuk mempercepat transisi rumah tangga menuju gaya hidup minim sampah, efisiensi daya, dan teknologi hijau.
            </p>

            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-[#D8F3DC]/85">
              <a
                href="#tentang"
                className="hover:text-[#FFB703] transition-colors underline-offset-4 hover:underline"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#tentang"
                className="hover:text-[#FFB703] transition-colors underline-offset-4 hover:underline"
              >
                YouTube
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#tentang"
                className="hover:text-[#FFB703] transition-colors underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#FFB703]">Tautan Cepat</h3>
            <ul className="space-y-2.5 text-sm text-[#D8F3DC]/80">
              <li>
                <a href="#beranda" className="hover:text-[#F8F9FA] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#edukasi" className="hover:text-[#F8F9FA] transition-colors">
                  Edukasi Minim Sampah
                </a>
              </li>
              <li>
                <a href="#energi" className="hover:text-[#F8F9FA] transition-colors">
                  Kampanye Hemat Energi
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-[#F8F9FA] transition-colors">
                  Kalkulator Listrik
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-[#F8F9FA] transition-colors">
                  Katalog Produk Hijau
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#FFB703]">Kontak Kampanye</h3>
            <ul className="space-y-3 text-sm text-[#D8F3DC]/80">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#52B788] mt-0.5 shrink-0" aria-hidden="true" />
                <span>halo@bumilestari.id</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#52B788] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm">+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#52B788] mt-0.5 shrink-0" aria-hidden="true" />
                <span>Rumah Belajar BumiLestari, Sleman, DI Yogyakarta</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#FFB703]">
              Buletin Tips Hijau Mingguan
            </h3>
            <p className="text-xs sm:text-sm text-[#D8F3DC]/80 leading-relaxed">
              Dapatkan panduan kompos, tips hemat listrik PLN, dan ulasan perangkat surya setiap Minggu pagi.
            </p>

            {subscribed ? (
              <div className="rounded-xl bg-[#132F23] border border-[#52B788]/40 p-3.5 flex items-start gap-2.5 text-xs text-[#D8F3DC]">
                <Check className="w-4 h-4 text-[#FFB703] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Terima kasih! Tips hijau mingguan akan dikirim ke{' '}
                  <strong className="text-[#F8F9FA]">{newsletterEmail}</strong>.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Alamat email untuk newsletter
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Masukkan email Anda"
                  className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#132F23] border border-white/15 text-sm text-[#F8F9FA] placeholder:text-[#D8F3DC]/50"
                />
                {newsletterError && (
                  <p role="alert" className="text-xs text-[#FFB703]">
                    {newsletterError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 min-h-[42px] rounded-xl bg-[#FFB703] text-[#1B4332] text-sm font-bold hover:bg-[#E5A400] transition-colors cursor-pointer"
                >
                  Berlangganan Gratis
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D8F3DC]/65">
          <p>© {new Date().getFullYear()} BumiLestari &amp; GreenTech. Seluruh hak cipta dilindungi.</p>
          <p>Dirancang untuk aksi iklim sehari-hari yang ringan dan terukur.</p>
        </div>
      </div>
    </footer>
  );
}
