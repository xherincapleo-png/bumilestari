import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Cpu,
  Lightbulb,
  Minus,
  Plus,
  PlugZap,
  RotateCcw,
  Sun,
  Wind,
} from 'lucide-react';
import { ENERGY_TABS, formatRupiah, type ProductCategory } from '../data/content';

interface EnergyCampaignSectionProps {
  onExploreGreenTech: (filter: ProductCategory) => void;
}

const BILL_PRESETS = [
  { label: '900 VA', bill: 350000, bulbs: 8, standby: 3 },
  { label: '1.300 VA', bill: 650000, bulbs: 12, standby: 5 },
  { label: '2.200 VA', bill: 1200000, bulbs: 16, standby: 7 },
  { label: '3.500 VA+', bill: 2200000, bulbs: 22, standby: 10 },
];

// Indonesian residential electricity tariff & emission benchmarks (PLN R-1/TR ~Rp 1.445/kWh, grid emission 0.85 kg CO2/kWh)
const TARIFF_PER_KWH = 1445;
const CO2_KG_PER_KWH = 0.85;
const CO2_PER_TREE_PER_YEAR_KG = 22;

function EnergySchematicVisual({ activeTabId }: { activeTabId: 'tips' | 'renewable' | 'smarthome' }) {
  if (activeTabId === 'renewable') {
    return (
      <div className="rounded-2xl bg-[#1B4332] text-[#F8F9FA] p-6 flex flex-col justify-between h-full">
        <div>
          <p className="text-xs font-medium text-[#FFB703] mb-1">
            Skema Aliran Energi Bersih Rumah Tangga
          </p>
          <h4 className="text-lg font-bold tracking-tight mb-4">
            Panel Surya Atap &amp; Turbin Mikro Terintegrasi
          </h4>
        </div>

        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto my-2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Diagram alir energi terbarukan dari panel surya dan turbin angin mikro ke inverter dan peralatan rumah"
        >
          {/* Sun & Solar Panel Node */}
          <circle cx="56" cy="36" r="14" fill="#FFB703" />
          <path d="M56 12V17M56 55V60M32 36H37M75 36H80M39 19L43 23M69 49L73 53M73 19L69 23M43 49L39 53" stroke="#FFB703" strokeWidth="2" strokeLinecap="round" />

          <rect x="20" y="70" width="96" height="44" rx="8" fill="#132F23" stroke="#52B788" strokeWidth="1.5" />
          <path d="M36 78L98 78M32 90L102 90M46 70V114M68 70V114M90 70V114" stroke="#52B788" strokeWidth="1" opacity="0.5" />
          <text x="68" y="130" textAnchor="middle" fill="#D8F3DC" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            PLTS Atap 2 kWp
          </text>

          {/* Micro Wind Node */}
          <g transform="translate(20 144)">
            <rect x="0" y="0" width="96" height="36" rx="8" fill="#132F23" stroke="#52B788" strokeWidth="1.2" opacity="0.9" />
            <text x="48" y="22" textAnchor="middle" fill="#F8F9FA" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Turbin Mikro 500W
            </text>
          </g>

          {/* Flow Arrows to Inverter */}
          <path d="M118 92H166" stroke="#FFB703" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M118 162H144V112H166" stroke="#52B788" strokeWidth="1.8" strokeDasharray="4 4" />

          {/* Smart Inverter Center */}
          <rect x="168" y="64" width="90" height="72" rx="10" fill="#23533E" stroke="#FFB703" strokeWidth="1.5" />
          <text x="213" y="96" textAnchor="middle" fill="#FFB703" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Inverter
          </text>
          <text x="213" y="114" textAnchor="middle" fill="#D8F3DC" fontSize="10" fontFamily="JetBrains Mono, monospace">
            DC → AC
          </text>

          {/* Flow to Eco Home */}
          <path d="M260 100H304" stroke="#FFB703" strokeWidth="2" />
          <polygon points="302,95 310,100 302,105" fill="#FFB703" />

          {/* Eco Home Loads */}
          <rect x="312" y="54" width="92" height="92" rx="10" fill="#132F23" stroke="#52B788" strokeWidth="1.5" />
          <path d="M328 84L358 64L388 84" stroke="#FFB703" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="336" y="86" width="44" height="32" rx="3" stroke="#52B788" strokeWidth="1.5" />
          <rect x="352" y="98" width="12" height="20" fill="#52B788" opacity="0.6" />
          <text x="358" y="135" textAnchor="middle" fill="#F8F9FA" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
            Beban Rumah
          </text>
        </svg>

        <div className="pt-4 mt-2 border-t border-white/15 grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-[#D8F3DC]/70">Radiasi Surya Rata-rata</p>
            <p className="font-mono tabular-nums text-sm font-semibold text-[#FFB703] mt-0.5">
              4,8 kWh/m²/hari
            </p>
          </div>
          <div>
            <p className="text-[#D8F3DC]/70">Garansi Performa Panel</p>
            <p className="font-mono tabular-nums text-sm font-semibold text-[#F8F9FA] mt-0.5">
              25 Tahun
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (activeTabId === 'smarthome') {
    return (
      <div className="rounded-2xl bg-[#1B4332] text-[#F8F9FA] p-6 flex flex-col justify-between h-full">
        <div>
          <p className="text-xs font-medium text-[#FFB703] mb-1">
            Otomatisasi Harian 24 Jam
          </p>
          <h4 className="text-lg font-bold tracking-tight mb-4">
            Jadwal Hemat Daya Tanpa Repot
          </h4>
        </div>

        <div className="space-y-3 my-2">
          {[
            { time: '06:00', event: 'Lampu teras & taman surya padam otomatis', saving: '0W terbuang' },
            { time: '09:00', event: 'Mode keluar rumah mematikan stop kontak ruang kerja', saving: '-45W siaga' },
            { time: '18:00', event: 'Lampu LED pintar menyala redup 60% hangat', saving: '-85% daya' },
            { time: '23:00', event: 'Power strip memutus TV, router cadangan & dispenser', saving: '-110W malam' },
          ].map((row) => (
            <div
              key={row.time}
              className="flex items-center justify-between gap-3 py-2.5 border-b border-white/10 last:border-b-0"
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono tabular-nums text-xs font-semibold text-[#FFB703] shrink-0">
                  {row.time}
                </span>
                <span className="text-xs sm:text-sm text-[#F8F9FA]/90 leading-snug">
                  {row.event}
                </span>
              </div>
              <span className="font-mono tabular-nums text-xs text-[#74C69D] whitespace-nowrap shrink-0">
                {row.saving}
              </span>
            </div>
          ))}
        </div>

        <p className="pt-4 mt-2 border-t border-white/15 text-xs text-[#D8F3DC]/80 leading-relaxed">
          Seluruh skenario dapat dijalankan hanya dengan kombinasi Lampu LED Pintar dan Stop Kontak Wi-Fi tanpa renovasi kabel rumah.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#1B4332] text-[#F8F9FA] p-6 flex flex-col justify-between h-full">
      <div>
        <p className="text-xs font-medium text-[#FFB703] mb-1">
          Profil Kebocoran Listrik Rumah Tangga
        </p>
        <h4 className="text-lg font-bold tracking-tight mb-4">
          Ke Mana Tagihan Bulanan Anda Pergi?
        </h4>
      </div>

      <div className="space-y-4 my-2">
        {[
          { label: 'Pendingin Ruangan (AC)', share: 48, note: 'Naikkan ke 25°C + bersihkan filter' },
          { label: 'Kulkas & Dispenser 24 Jam', share: 20, note: 'Jaga jarak dinding 10cm & matikan pemanas malam' },
          { label: 'Pencahayaan Rumah', share: 18, note: 'Tukar pijar/CFL ke LED 9W hemat 85%' },
          { label: 'Perangkat Standby (Phantom Load)', share: 14, note: 'Putus arus penuh lewat smart power strip' },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
              <span className="font-medium text-[#F8F9FA]">{item.label}</span>
              <span className="font-mono tabular-nums font-semibold text-[#FFB703]">
                {item.share}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/12 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#52B788]"
                style={{ width: `${item.share}%` }}
              />
            </div>
            <p className="text-xs text-[#D8F3DC]/75 mt-1">{item.note}</p>
          </div>
        ))}
      </div>

      <p className="pt-4 mt-2 border-t border-white/15 text-xs text-[#D8F3DC]/80 leading-relaxed">
        Menyasar 4 pos di atas sekaligus memberikan penurunan tagihan tercepat tanpa mengurangi kenyamanan keluarga.
      </p>
    </div>
  );
}

export function EnergyCampaignSection({ onExploreGreenTech }: EnergyCampaignSectionProps) {
  const [activeTab, setActiveTab] = useState<'tips' | 'renewable' | 'smarthome'>('tips');

  // Calculator state
  const [monthlyBill, setMonthlyBill] = useState<number>(650000);
  const [bulbCount, setBulbCount] = useState<number>(12);
  const [standbyDevices, setStandbyDevices] = useState<number>(5);
  const [options, setOptions] = useState({
    led: true,
    solar: false,
    smartPlug: true,
    acOptimize: false,
  });

  const currentTab = ENERGY_TABS.find((t) => t.id === activeTab) ?? ENERGY_TABS[0];

  const toggleOption = (key: keyof typeof options) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetCalculator = () => {
    setMonthlyBill(650000);
    setBulbCount(12);
    setStandbyDevices(5);
    setOptions({ led: true, solar: false, smartPlug: true, acOptimize: false });
  };

  // Transparent, realistic Indonesian household energy & carbon simulation
  const simulation = useMemo(() => {
    const safeBill = Math.max(100000, Math.min(10000000, monthlyBill || 0));
    const baseMonthlyKwh = safeBill / TARIFF_PER_KWH;

    // 1. LED upgrade: replacing incandescent/CFL (~35W avg -> 9W LED = 26W saved/bulb * 5h/day * 30d = 3.9 kWh/bulb/month), capped at 28% of total bill
    const ledKwhMonth = options.led
      ? Math.min(bulbCount * 3.9, baseMonthlyKwh * 0.28)
      : 0;

    // 2. Smart Plug / Power Strip: cuts standby phantom load (~9W/device * 16h/day * 30d = 4.32 kWh/device/month), capped at 14% of total bill
    const smartPlugKwhMonth = options.smartPlug
      ? Math.min(standbyDevices * 4.32, baseMonthlyKwh * 0.14)
      : 0;

    // 3. AC optimization (25°C + natural ventilation): ~15% of base consumption
    const acKwhMonth = options.acOptimize ? baseMonthlyKwh * 0.15 : 0;

    // 4. Rooftop Solar PV: offsets 48% of remaining daytime & net consumption
    const remainingAfterEfficiency = Math.max(
      0,
      baseMonthlyKwh - ledKwhMonth - smartPlugKwhMonth - acKwhMonth
    );
    const solarKwhMonth = options.solar ? remainingAfterEfficiency * 0.48 : 0;

    // Total monthly kWh saved (capped realistically at 82% of grid usage)
    const totalSavedKwhMonth = Math.min(
      baseMonthlyKwh * 0.82,
      ledKwhMonth + smartPlugKwhMonth + acKwhMonth + solarKwhMonth
    );

    const savedPercent = baseMonthlyKwh > 0 ? (totalSavedKwhMonth / baseMonthlyKwh) * 100 : 0;
    const savedRupiahMonth = totalSavedKwhMonth * TARIFF_PER_KWH;
    const savedRupiahYear = savedRupiahMonth * 12;
    const savedKwhYear = totalSavedKwhMonth * 12;
    const co2SavedYearKg = savedKwhYear * CO2_KG_PER_KWH;
    const treesEquivalent = Math.max(0, Math.round(co2SavedYearKg / CO2_PER_TREE_PER_YEAR_KG));
    const newMonthlyBill = Math.max(0, safeBill - savedRupiahMonth);

    return {
      safeBill,
      baseMonthlyKwh,
      totalSavedKwhMonth,
      savedPercent,
      savedRupiahMonth,
      savedRupiahYear,
      savedKwhYear,
      co2SavedYearKg,
      treesEquivalent,
      newMonthlyBill,
    };
  }, [monthlyBill, bulbCount, standbyDevices, options]);

  const anyOptionActive = Object.values(options).some(Boolean);

  return (
    <section id="energi" className="py-16 lg:py-24 bg-[#F8F9FA] border-b border-[#1B4332]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part A: Energy Education Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2D6A4F] mb-2">
              Bagian 02 · Kampanye Hemat Energi &amp; Green Tech
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B4332]"
              style={{ textWrap: 'balance' }}
            >
              Teknologi Hijau untuk Efisiensi Listrik Rumah Tangga
            </h2>
          </div>

          {/* Interactive Tab Bar */}
          <div
            role="tablist"
            aria-label="Kategori edukasi energi"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#F4F1DE] border border-[#1B4332]/10 self-start lg:self-auto"
          >
            {ENERGY_TABS.map((tab) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4332] text-[#F8F9FA] shadow-xs'
                      : 'text-[#1B4332]/75 hover:text-[#1B4332]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Content Panel */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20"
        >
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1B4332]/12 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#2D6A4F] mb-2">{currentTab.kicker}</p>
              <h3 className="text-2xl font-bold text-[#1B4332] tracking-tight mb-3">
                {currentTab.title}
              </h3>
              <p className="text-sm sm:text-base text-[#1B4332]/75 leading-relaxed mb-6">
                {currentTab.lead}
              </p>

              <div className="divide-y divide-[#1B4332]/10 border-t border-[#1B4332]/10">
                {currentTab.points.map((point) => (
                  <div key={point.title} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                      <h4 className="text-base font-semibold text-[#1B4332]">{point.title}</h4>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#2D6A4F]">
                        {point.metric}
                      </span>
                    </div>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 pt-4 border-t border-[#1B4332]/10 text-xs font-medium text-[#1B4332]/70">
              Catatan lapangan: {currentTab.visualNote}
            </p>
          </div>

          <div className="lg:col-span-5">
            <EnergySchematicVisual activeTabId={activeTab} />
          </div>
        </div>

        {/* Part B: Interactive Energy Savings Calculator */}
        <div
          id="kalkulator"
          className="scroll-mt-24 rounded-3xl bg-[#F4F1DE] border border-[#1B4332]/12 p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2D6A4F] mb-1.5">
                Simulasi Interaktif · Kalkulator Hemat Listrik &amp; Emisi Karbon
              </p>
              <h3
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1B4332]"
                style={{ textWrap: 'balance' }}
              >
                Hitung Potensi Penghematan Tagihan &amp; Pengurangan CO₂ Rumah Anda
              </h3>
            </div>

            <button
              type="button"
              onClick={resetCalculator}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#1B4332]/15 bg-[#F8F9FA] text-xs font-medium text-[#1B4332] hover:bg-white transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Atur Ulang</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Calculator Controls */}
            <div className="lg:col-span-7 bg-[#F8F9FA] rounded-2xl border border-[#1B4332]/10 p-6 space-y-6">
              {/* Monthly Bill Input + Presets */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="monthly-bill-input"
                    className="text-sm font-semibold text-[#1B4332]"
                  >
                    Perkiraan Tagihan Listrik Bulanan
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-[#1B4332]/65">Rp</span>
                    <input
                      id="monthly-bill-input"
                      type="number"
                      min={150000}
                      max={5000000}
                      step={50000}
                      value={monthlyBill}
                      onChange={(e) => setMonthlyBill(Number(e.target.value) || 0)}
                      className="w-32 px-2.5 py-1.5 rounded-lg border border-[#1B4332]/20 bg-white font-mono tabular-nums text-sm font-semibold text-[#1B4332] text-right"
                    />
                  </div>
                </div>

                <input
                  type="range"
                  aria-label="Geser perkiraan tagihan listrik bulanan"
                  min={150000}
                  max={5000000}
                  step={50000}
                  value={Math.min(5000000, Math.max(150000, monthlyBill))}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="eco-range my-2"
                />

                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#1B4332]/60 mb-3">
                  <span>Rp 150.000</span>
                  <span>±{Math.round(simulation.baseMonthlyKwh)} kWh/bln</span>
                  <span>Rp 5.000.000</span>
                </div>

                {/* Quick Household Daya Presets */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-[#1B4332]/65 mr-1">Profil cepat:</span>
                  {BILL_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setMonthlyBill(preset.bill);
                        setBulbCount(preset.bulbs);
                        setStandbyDevices(preset.standby);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        monthlyBill === preset.bill
                          ? 'bg-[#1B4332] text-[#F8F9FA] border-[#1B4332]'
                          : 'bg-white text-[#1B4332]/80 border-[#1B4332]/15 hover:border-[#52B788]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bulbs & Standby Device Steppers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1B4332]/10">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#1B4332]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#1B4332]">Jumlah Titik Lampu</p>
                    <p className="text-xs text-[#1B4332]/60">Lampu aktif harian</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Kurangi jumlah lampu"
                      onClick={() => setBulbCount((v) => Math.max(2, v - 1))}
                      className="w-8 h-8 rounded-lg border border-[#1B4332]/15 flex items-center justify-center text-[#1B4332] hover:bg-[#F4F1DE] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center font-mono tabular-nums text-sm font-semibold text-[#1B4332]">
                      {bulbCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah jumlah lampu"
                      onClick={() => setBulbCount((v) => Math.min(40, v + 1))}
                      className="w-8 h-8 rounded-lg border border-[#1B4332]/15 flex items-center justify-center text-[#1B4332] hover:bg-[#F4F1DE] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#1B4332]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#1B4332]">Perangkat Standby</p>
                    <p className="text-xs text-[#1B4332]/60">TV, router, dispenser</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Kurangi jumlah perangkat standby"
                      onClick={() => setStandbyDevices((v) => Math.max(1, v - 1))}
                      className="w-8 h-8 rounded-lg border border-[#1B4332]/15 flex items-center justify-center text-[#1B4332] hover:bg-[#F4F1DE] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center font-mono tabular-nums text-sm font-semibold text-[#1B4332]">
                      {standbyDevices}
                    </span>
                    <button
                      type="button"
                      aria-label="Tambah jumlah perangkat standby"
                      onClick={() => setStandbyDevices((v) => Math.min(20, v + 1))}
                      className="w-8 h-8 rounded-lg border border-[#1B4332]/15 flex items-center justify-center text-[#1B4332] hover:bg-[#F4F1DE] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Checkboxes */}
              <div className="pt-4 border-t border-[#1B4332]/10">
                <p className="text-sm font-semibold text-[#1B4332] mb-3">
                  Pilih Langkah Penghematan Energi
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      key: 'led' as const,
                      title: 'Ganti ke Lampu LED',
                      desc: 'Hemat daya pencahayaan hingga 85%',
                      icon: Lightbulb,
                    },
                    {
                      key: 'solar' as const,
                      title: 'Pasang Solar Panel',
                      desc: 'PLTS atap memangkas ±48% beban PLN',
                      icon: Sun,
                    },
                    {
                      key: 'smartPlug' as const,
                      title: 'Gunakan Smart Plug',
                      desc: 'Hentikan kebocoran phantom load',
                      icon: PlugZap,
                    },
                    {
                      key: 'acOptimize' as const,
                      title: 'Optimalisasi AC 25°C',
                      desc: 'Tekan beban kompresor sekitar 15%',
                      icon: Wind,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = options[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="switch"
                        aria-checked={active}
                        onClick={() => toggleOption(item.key)}
                        className={`flex items-start gap-3 text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#E8F5EE] border-[#52B788] text-[#1B4332]'
                            : 'bg-white border-[#1B4332]/12 text-[#1B4332]/80 hover:border-[#1B4332]/30'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'bg-[#1B4332] text-[#FFB703]'
                              : 'border border-[#1B4332]/25 bg-white'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                item.key === 'solar' ? 'text-[#E5A400]' : 'text-[#2D6A4F]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="text-sm font-semibold text-[#1B4332]">
                              {item.title}
                            </span>
                          </div>
                          <p className="text-xs text-[#1B4332]/70 mt-0.5 leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Results Output Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#1B4332] text-[#F8F9FA] p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium text-[#FFB703] mb-1">
                    Hasil Simulasi Tahunan Anda
                  </p>
                  <p className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#F8F9FA] tracking-tight">
                    {formatRupiah(simulation.savedRupiahYear)}
                  </p>
                  <p className="text-xs sm:text-sm text-[#D8F3DC]/80 mt-1">
                    Estimasi penghematan biaya per tahun (
                    <span className="font-mono tabular-nums text-[#FFB703]">
                      {formatRupiah(simulation.savedRupiahMonth)}/bln
                    </span>
                    )
                  </p>
                </div>

                {/* Carbon & Energy Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 py-5 border-y border-white/15">
                  <div>
                    <p className="text-xs text-[#D8F3DC]/75 mb-1">Pengurangan Emisi CO₂</p>
                    <p className="font-mono tabular-nums text-2xl font-bold text-[#52B788]">
                      {Math.round(simulation.co2SavedYearKg).toLocaleString('id-ID')} kg
                    </p>
                    <p className="text-xs text-[#D8F3DC]/70 mt-0.5">CO₂ ditekan / tahun</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#D8F3DC]/75 mb-1">Energi Listrik Dihemat</p>
                    <p className="font-mono tabular-nums text-2xl font-bold text-[#FFB703]">
                      {Math.round(simulation.savedKwhYear).toLocaleString('id-ID')} kWh
                    </p>
                    <p className="text-xs text-[#D8F3DC]/70 mt-0.5">
                      Setara {simulation.treesEquivalent} pohon dewasa
                    </p>
                  </div>
                </div>

                {/* Before vs After Bar Comparison */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#D8F3DC]/80">Tagihan Saat Ini</span>
                    <span className="font-mono tabular-nums text-[#F8F9FA]">
                      {formatRupiah(simulation.safeBill)}/bln
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full rounded-full bg-white/45 w-full" />
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-[#D8F3DC]/80">
                      Estimasi Setelah Langkah Hijau ({Math.round(simulation.savedPercent)}% hemat)
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#FFB703]">
                      {formatRupiah(simulation.newMonthlyBill)}/bln
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#52B788] transition-all duration-300"
                      style={{
                        width: `${Math.max(12, Math.round(100 - simulation.savedPercent))}%`,
                      }}
                    />
                  </div>

                  {!anyOptionActive && (
                    <p className="text-xs text-[#FFB703] pt-1">
                      Aktifkan minimal satu langkah penghematan di sebelah kiri untuk melihat dampaknya.
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/15 space-y-3">
                <button
                  type="button"
                  onClick={() => onExploreGreenTech('greentech')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#FFB703] text-[#1B4332] text-sm font-bold hover:bg-[#E5A400] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Produk Hemat Energi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <p className="text-[11px] text-[#D8F3DC]/65 leading-relaxed">
                  Perhitungan mengacu pada tarif rumah tangga non-subsidi ±Rp 1.445/kWh dan faktor emisi jaringan listrik Indonesia 0,85 kg CO₂/kWh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
