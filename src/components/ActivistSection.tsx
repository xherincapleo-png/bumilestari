import { useState, type FormEvent } from 'react';
import { Check, Users } from 'lucide-react';
import { ACTIVIST_IMAGE } from '../data/content';
import { SafeImage } from './ZeroWastePlates';

const ACHIEVEMENTS = [
  { metric: '12.400+ kg', detail: 'Sampah plastik sekali pakai terkurangi bersama warga kota' },
  { metric: '540+ rumah', detail: 'Rumah tangga beralih ke lampu LED pintar dan panel surya' },
  { metric: '38 lokakarya', detail: 'Kelas kompos rumahan & audit hemat listrik di 9 kota' },
];

export function ActivistSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Minim Sampah & Kompos');
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Mohon masukkan nama Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    setError('');
    setJoined(true);
  };

  return (
    <section id="tentang" className="scroll-mt-20 py-16 lg:py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Portrait & Story Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden border border-[#1B4332]/12 bg-[#F4F1DE] aspect-[4/3] lg:flex-1 lg:aspect-auto min-h-[300px]">
              <SafeImage
                src={ACTIVIST_IMAGE}
                alt="Nadia Kusuma, penggiat lingkungan pendiri BumiLestari, di kebun atap perkotaan dengan panel surya"
                fallbackTitle="Nadia Kusuma — Penggiat Lingkungan"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#132F23]/85 via-[#132F23]/30 to-transparent p-5">
                <p className="text-sm font-semibold text-[#F8F9FA]">Nadia Kusuma</p>
                <p className="text-xs text-[#D8F3DC]/85">
                  Penggiat Lingkungan &amp; Inisiator BumiLestari · Yogyakarta &amp; Jakarta
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative, Achievements & Community Join Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-sm font-medium text-[#2D6A4F] mb-2">
                Bagian 04 · Profil Penggiat Lingkungan &amp; Komunitas
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Berawal dari Satu Dapur Bebas Plastik hingga Ratusan Rumah Hemat Energi
              </h2>
              <p className="text-base text-[#1B4332]/80 leading-relaxed mb-4">
                Sejak 2022, Nadia Kusuma bersama relawan lingkungan lokal membangun BumiLestari sebagai ruang belajar terbuka agar transisi gaya hidup hijau terasa membumi, terukur, dan terjangkau bagi keluarga Indonesia.
              </p>
              <p className="text-sm sm:text-base text-[#1B4332]/75 leading-relaxed">
                Dari lokakarya kompos ember tumpuk di balai warga hingga pendampingan pemasangan lampu LED dan panel surya atap, setiap langkah kecil yang dilakukan bersama terbukti menciptakan dampak ekologis yang nyata.
              </p>
            </div>

            {/* Quantified Impact Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-6 border-y border-[#1B4332]/12">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.metric}>
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#1B4332] mb-1">
                    {item.metric}
                  </p>
                  <p className="text-xs sm:text-sm text-[#1B4332]/75 leading-snug">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Community Join Form */}
            <div className="rounded-2xl bg-[#F4F1DE] border border-[#1B4332]/12 p-6">
              {joined ? (
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-[#FFB703] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1B4332] mb-1">
                      Selamat bergabung di Komunitas BumiLestari, {name}!
                    </h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed mb-3">
                      Undangan grup diskusi dan jadwal kelas terdekat untuk topik{' '}
                      <span className="font-semibold text-[#1B4332]">{focus}</span> telah kami kirim ke{' '}
                      <span className="font-mono text-xs">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setJoined(false);
                        setName('');
                        setEmail('');
                      }}
                      className="text-xs font-semibold text-[#2D6A4F] underline underline-offset-4 cursor-pointer"
                    >
                      Daftarkan anggota keluarga lainnya
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleJoin} className="space-y-4">
                  <div className="flex items-center gap-2 text-[#1B4332]">
                    <Users className="w-4 h-4 text-[#2D6A4F]" aria-hidden="true" />
                    <h3 className="text-base font-bold">
                      Gabung Komunitas Aksi Hijau &amp; Lokakarya Bulanan
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="community-name" className="sr-only">
                        Nama lengkap
                      </label>
                      <input
                        id="community-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama lengkap"
                        className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#1B4332]/15 bg-white text-sm text-[#1B4332]"
                      />
                    </div>
                    <div>
                      <label htmlFor="community-email" className="sr-only">
                        Alamat email
                      </label>
                      <input
                        id="community-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@anda.com"
                        className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#1B4332]/15 bg-white text-sm text-[#1B4332]"
                      />
                    </div>
                    <div>
                      <label htmlFor="community-focus" className="sr-only">
                        Minat kampanye
                      </label>
                      <select
                        id="community-focus"
                        value={focus}
                        onChange={(e) => setFocus(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#1B4332]/15 bg-white text-sm text-[#1B4332]"
                      >
                        <option value="Minim Sampah & Kompos">Minim Sampah &amp; Kompos</option>
                        <option value="Hemat Listrik & Smart Home">Hemat Listrik &amp; Smart Home</option>
                        <option value="Panel Surya Atap">Panel Surya Atap</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#1B4332]/65">
                      Gratis untuk umum · Jadwal lokakarya daring &amp; luring setiap akhir pekan.
                    </p>
                    <button
                      type="submit"
                      className="px-5 py-2.5 min-h-[42px] rounded-xl bg-[#1B4332] text-[#F8F9FA] text-sm font-semibold hover:bg-[#132F23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Gabung Komunitas
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
