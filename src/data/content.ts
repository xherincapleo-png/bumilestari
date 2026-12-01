export interface EducationGuide {
  id: string;
  number: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  impactHighlight: string;
  intro: string;
  steps: {
    heading: string;
    detail: string;
  }[];
  checklist: string[];
  recommendedAction: {
    label: string;
    targetSection: string;
    catalogFilter?: ProductCategory;
  };
}

export interface EnergyTab {
  id: 'tips' | 'renewable' | 'smarthome';
  label: string;
  kicker: string;
  title: string;
  lead: string;
  points: {
    title: string;
    metric: string;
    description: string;
  }[];
  visualNote: string;
}

export type ProductCategory = 'all' | 'greentech' | 'zerowaste';

export interface EcoProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  price: number;
  image?: string;
  plateType?: 'bamboo-cutlery' | 'bottle-tote';
  envBenefit: string;
  specLabel: string;
  co2SavedPerYearKg: number;
  plasticSavedPerYearUnits?: number;
}

export const HERO_IMAGE = '/src/assets/images/hero_eco_solar_home_1796116429749.jpg';
export const ACTIVIST_IMAGE = '/src/assets/images/activist_eco_portrait_1796116434380.jpg';

export const CAMPAIGN_METRICS = [
  {
    value: '12.400+ kg',
    label: 'Sampah plastik sekali pakai berhasil dicegah sejak 2022',
  },
  {
    value: '540+ rumah',
    label: 'Keluarga beralih ke pencahayaan LED pintar dan energi surya',
  },
  {
    value: '86,4 ton CO₂',
    label: 'Estimasi emisi karbon rumah tangga yang ditekan setiap tahun',
  },
];

export const EDUCATION_GUIDES: EducationGuide[] = [
  {
    id: 'prinsip-5r',
    number: '01',
    category: 'Minim Sampah',
    readTime: '4 mnt baca',
    title: 'Prinsip 5R dalam Kehidupan Sehari-hari',
    summary:
      'Urutan praktis Refuse, Reduce, Reuse, Recycle, dan Rot untuk memangkas volume sampah rumah tangga hingga 70% tanpa merasa terbebani.',
    impactHighlight: 'Hemat ±18 kg sampah anorganik per orang/tahun',
    intro:
      'Gaya hidup minim sampah bukan soal kesempurnaan instan, melainkan kebiasaan sadar yang diulang setiap hari. Prinsip 5R bekerja paling efektif bila dijalankan secara berurutan dari langkah pertama.',
    steps: [
      {
        heading: '1. Refuse (Tolak yang Tidak Perlu)',
        detail:
          'Mulai dari menolak kantong kresek, sedotan plastik, sendok sekali pakai dari pesan antar, serta brosur atau suvenir kemasan berlebih.',
      },
      {
        heading: '2. Reduce (Kurangi Konsumsi Berlebih)',
        detail:
          'Beli bahan pangan sesuai rencana menu mingguan dan pilih kemasan isi ulang (refill) ukuran besar untuk mengurangi limbah kemasan saset.',
      },
      {
        heading: '3. Reuse (Gunakan Kembali)',
        detail:
          'Biasakan membawa botol minum insulated, tas belanja kain lipat, dan wadah kaca saat membeli makanan atau bahan pasar.',
      },
      {
        heading: '4. Recycle (Daur Ulang Terpilah)',
        detail:
          'Pisahkan kertas, kardus, kaca, dan plastik bersih kering lalu salurkan ke bank sampah terdekat atau layanan jemput daur ulang.',
      },
      {
        heading: '5. Rot (Komposkan Sisa Organik)',
        detail:
          'Olahan sisa sayur, kulit buah, dan ampas kopi menyumbang lebih dari 50% timbulan sampah rumah tangga—kembalikan ke tanah lewat kompos.',
      },
    ],
    checklist: [
      'Menyimpan tas belanja lipat permanen di tas kerja atau bagasi kendaraan',
      'Memilih opsi tanpa alat makan plastik saat memesan makanan daring',
      'Menyediakan dua wadah terpisah di dapur untuk sampah organik dan anorganik kering',
      'Membeli kebutuhan rumah tangga dalam kemasan isi ulang atau curah',
    ],
    recommendedAction: {
      label: 'Lihat Perlengkapan Zero Waste',
      targetSection: '#katalog',
      catalogFilter: 'zerowaste',
    },
  },
  {
    id: 'kompos-bebas-plastik',
    number: '02',
    category: 'Dapur Lestari',
    readTime: '5 mnt baca',
    title: 'Panduan Kompos Rumahan & Bebas Plastik',
    summary:
      'Cara mudah mengolah sisa dapur di lahan sempit tanpa bau menyengat menggunakan metode ember tumpuk dan substitusi plastik sekali pakai.',
    impactHighlight: 'Mengurangi gas metana TPA hingga 55% per keluarga',
    intro:
      'Sisa makanan yang berakhir di Tempat Pemrosesan Akhir (TPA) tertutup akan membusuk tanpa oksigen dan menghasilkan gas metana—gas rumah kaca yang 28 kali lebih kuat dari CO₂. Mengompos di rumah jauh lebih bersih dan mudah dari yang dibayangkan.',
    steps: [
      {
        heading: 'Seimbangkan Unsur Hijau & Cokelat',
        detail:
          'Padukan 1 bagian sampah basah kaya nitrogen (potongan sayur, kulit buah, ampas teh) dengan 2 bagian bahan kering kaya karbon (daun kering, sekam, sobekan kardus polos) agar kompos tidak bau.',
      },
      {
        heading: 'Gunakan Komposter Ember Tumpuk atau Takakura',
        detail:
          'Di rumah atau apartemen mungil, keranjang Takakura atau dua ember bertutup berlubang sirkulasi sudah cukup untuk mengolah 1–2 kg sisa dapur per minggu.',
      },
      {
        heading: 'Aduk Ringan & Panen dalam 4–6 Minggu',
        detail:
          'Aduk seminggu sekali untuk menjaga suplai oksigen. Saat warna berubah cokelat gelap dan beraroma tanah hutan, kompos siap menyuburkan tanaman pot.',
      },
      {
        heading: 'Ganti 4 Plastik Paling Umum di Dapur',
        detail:
          'Tukar plastik wrap dengan penutup silikon/kain lilin lebah, ganti spons sintetis dengan loofah alami, dan gunakan wadah kaca untuk menyimpan bahan segar.',
      },
    ],
    checklist: [
      'Menyiapkan wadah khusus sisa sayur mentah di dekat area persiapan masak',
      'Menyimpan persediaan daun kering atau sekam sebagai penutup lapisan kompos',
      'Beralih ke sabun cuci piring isi ulang dan sikat cuci berbahan kayu/sabut',
      'Membawa wadah sendiri saat belanja tahu, tempe, atau lauk matang',
    ],
    recommendedAction: {
      label: 'Mulai dari Kit Minim Sampah',
      targetSection: '#katalog',
      catalogFilter: 'zerowaste',
    },
  },
  {
    id: 'jejak-karbon-pribadi',
    number: '03',
    category: 'Iklim & Energi',
    readTime: '4 mnt baca',
    title: 'Memahami Jejak Karbon Pribadi',
    summary:
      'Mengenali tiga penyumbang terbesar emisi karbon harian—listrik rumah tangga, mobilitas, dan konsumsi pangan—serta langkah terukur untuk menurunkannya.',
    impactHighlight: '1 kWh listrik di Indonesia setara ±0,85 kg CO₂',
    intro:
      'Jejak karbon adalah total emisi gas rumah kaca yang dihasilkan secara langsung maupun tidak langsung dari aktivitas kita. Memahami porsi terbesarnya membantu kita memprioritaskan perubahan yang dampaknya paling signifikan.',
    steps: [
      {
        heading: 'Konsumsi Listrik Rumah Tangga (35–45%)',
        detail:
          'Karena pembangkitan listrik nasional masih didominasi batu bara, setiap penghematan 100 kWh per bulan otomatis mencegah sekitar 85 kg emisi CO₂ dilepas ke atmosfer.',
      },
      {
        heading: 'Transportasi Harian (25–35%)',
        detail:
          'Menggabungkan jadwal perjalanan, menggunakan transportasi publik 2–3 kali seminggu, atau beralih ke sepeda/kendaraan listrik memangkas emisi bensin secara drastis.',
      },
      {
        heading: 'Pola Makan & Limbah Pangan (15–25%)',
        detail:
          'Memperbanyak pangan nabati lokal, menghabiskan makanan tanpa sisa, serta memilih bahan pangan musiman dari petani sekitar mengurangi rantai dingin beremisi tinggi.',
      },
      {
        heading: 'Audit Cepat dengan Kalkulator Energi',
        detail:
          'Ukur konsumsi bulanan rumah Anda lalu simulasikan dampak penggantian lampu LED, smart plug, dan panel surya atap secara langsung.',
      },
    ],
    checklist: [
      'Mencatat angka pemakaian kWh bulanan dari meteran atau aplikasi PLN Mobile',
      'Menerapkan minimal dua hari menu berbasis nabati lokal setiap pekan',
      'Mematikan seluruh perangkat standby sebelum tidur dengan stop kontak pintar',
      'Menghitung potensi penurunan emisi tahunan melalui kalkulator energi',
    ],
    recommendedAction: {
      label: 'Hitung Penghematan di Kalkulator',
      targetSection: '#kalkulator',
    },
  },
];

export const ENERGY_TABS: EnergyTab[] = [
  {
    id: 'tips',
    label: 'Tips Hemat Listrik',
    kicker: 'Efisiensi Harian · Tanpa Biaya Besar',
    title: 'Pangkas Kebocoran Daya Harian di Setiap Ruangan',
    lead: 'Sebagian besar pemborosan listrik rumah tangga terjadi tanpa disadari—dari perangkat dalam mode siaga hingga pengaturan pendingin ruangan yang terlalu rendah.',
    points: [
      {
        title: 'Hentikan Phantom Load (Beban Siaga)',
        metric: 'Hemat 8–12% tagihan',
        description:
          'Televisi, konsol gim, microwave, dan pengisi daya yang tetap tertancap menyedot 5–15 Watt terus-menerus. Cabut steker atau gunakan stop kontak pintar berjadwal.',
      },
      {
        title: 'Optimalisasi Suhu AC di 25°C',
        metric: 'Hemat ±6% per +1°C',
        description:
          'Setiap kenaikan 1°C pada thermostat AC menekan beban kompresor secara nyata. Kombinasikan suhu 25°C dengan kipas angin kecepatan rendah dan bersihkan filter tiap bulan.',
      },
      {
        title: 'Maksimalkan Pencahayaan & Ventilasi Alami',
        metric: 'Kurangi nyala lampu 4 jam/hari',
        description:
          'Buka tirai sejak pagi, gunakan cat dinding bernuansa terang untuk memantulkan cahaya matahari, dan manfaatkan bukaan ventilasi silang agar suhu ruangan tetap sejuk.',
      },
    ],
    visualNote: 'Perubahan kebiasaan sederhana dapat memangkas 18–25% konsumsi kWh dalam 30 hari pertama.',
  },
  {
    id: 'renewable',
    label: 'Energi Terbarukan',
    kicker: 'PLTS Atap & Turbin Mikro',
    title: 'Memanen Matahari Tropis dan Angin Lokal secara Mandiri',
    lead: 'Sebagai negara khatulistiwa dengan rata-rata radiasi surya 4,8 kWh/m² per hari, atap rumah di Indonesia merupakan sumber energi bersih paling potensial.',
    points: [
      {
        title: 'Panel Surya Atap (Rooftop Solar PV)',
        metric: 'Tekan tagihan 45–60%',
        description:
          'Sistem PLTS atap 1,5–3 kWp mampu memasok kebutuhan listrik siang hari untuk kulkas, perangkat kerja, dan AC dengan masa pakai panel mencapai 25 tahun.',
      },
      {
        title: 'Turbin Angin Skala Mikro (Micro-Wind)',
        metric: 'Ideal pesisir & dataran tinggi',
        description:
          'Untuk kawasan berangin konsisten (>4 m/s), turbin angin vertikal 400W–1kW melengkapi panel surya karena tetap menghasilkan listrik pada malam hari maupun saat mendung.',
      },
      {
        title: 'Pengisian Daya Mandiri & Penerangan Luar',
        metric: '0 Rp biaya listrik taman',
        description:
          'Memulai transisi energi terbarukan tidak harus langsung memasang instalasi atap—lampu taman surya dan pengisi daya surya portabel adalah langkah awal yang langsung terasa.',
      },
    ],
    visualNote: 'Sistem surya 2 kWp di rumah perkotaan mencegah rata-rata 2.400 kg emisi CO₂ setiap tahun.',
  },
  {
    id: 'smarthome',
    label: 'Peran Smart Home',
    kicker: 'Otomatisasi Efisiensi · Teknologi Hijau',
    title: 'Biarkan Sensor dan Otomatisasi Menjaga Konsumsi Daya Anda',
    lead: 'Teknologi rumah pintar modern bukan sekadar kenyamanan, melainkan asisten energi yang memastikan tidak ada satu watt pun terbuang saat ruangan kosong.',
    points: [
      {
        title: 'Penjadwalan & Peredupan Lampu Pintar',
        metric: 'Hemat hingga 85% vs pijar',
        description:
          'Lampu LED pintar menyesuaikan intensitas cahaya mengikuti jam matahari terbenam dan padam otomatis saat penghuni keluar dari area rumah (geofencing).',
      },
      {
        title: 'Pemantauan Daya Real-Time di Stop Kontak',
        metric: 'Deteksi perangkat boros',
        description:
          'Smart Wi-Fi Power Strip mencatat konsumsi Watt per soket di ponsel sehingga Anda langsung mengetahui perangkat mana yang menyedot daya paling tinggi.',
      },
      {
        title: 'Sensor Gerak & Pemutus Arus Otomatis',
        metric: 'Nol lupa mematikan alat',
        description:
          'Atur rutinitas malam agar dispenser air panas, monitor kerja, dan set-top box terputus otomatis pukul 23.00 dan menyala kembali pukul 06.00.',
      },
    ],
    visualNote: 'Otomatisasi sederhana memastikan penghematan tetap konsisten meski jadwal keluarga padat.',
  },
];

export const ECO_PRODUCTS: EcoProduct[] = [
  {
    id: 'smart-led-9w',
    name: 'Lampu LED Pintar (Smart LED Bulb) 9W',
    subtitle: 'Wi-Fi · Warm to Daylight · E27',
    category: 'greentech',
    categoryLabel: 'Hemat Energi & Green Tech',
    price: 129000,
    image: '/src/assets/images/product_smart_led_1796116429979.jpg',
    envBenefit: 'Hemat energi hingga 85% dibanding lampu pijar, jadwal nyala-mati & redup diatur lewat aplikasi.',
    specLabel: '9W setara 60W · Umur 25.000 jam',
    co2SavedPerYearKg: 42,
  },
  {
    id: 'smart-wifi-power-strip',
    name: 'Smart Wi-Fi Power Strip (Stop Kontak Pintar)',
    subtitle: '4 Soket Independen · Monitor Watt',
    category: 'greentech',
    categoryLabel: 'Hemat Energi & Green Tech',
    price: 285000,
    image: '/src/assets/images/product_smart_power_strip_1796116431395.jpg',
    envBenefit: 'Memutus arus listrik otomatis sesuai jadwal untuk menghilangkan phantom load perangkat standby.',
    specLabel: 'Maks 2.500W · Proteksi Lonjakan',
    co2SavedPerYearKg: 68,
  },
  {
    id: 'solar-garden-wall-light',
    name: 'Solar Garden & Wall Light (Lampu Taman Surya)',
    subtitle: 'IP65 Tahan Hujan · Sensor Senja',
    category: 'greentech',
    categoryLabel: 'Hemat Energi & Green Tech',
    price: 195000,
    image: '/src/assets/images/product_solar_garden_light_1796116432359.jpg',
    envBenefit: '100% bertenaga matahari tanpa kabel listrik PLN, menyala otomatis hingga 12 jam sepanjang malam.',
    specLabel: 'Panel Monokristalin · LED 3000K',
    co2SavedPerYearKg: 54,
  },
  {
    id: 'portable-solar-charger-20k',
    name: 'Portable Solar Charger 20.000mAh',
    subtitle: '4 Panel Surya Lipat · USB-C PD 20W',
    category: 'greentech',
    categoryLabel: 'Hemat Energi & Green Tech',
    price: 465000,
    image: '/src/assets/images/product_solar_charger_1796116434172.jpg',
    envBenefit: 'Mengisi daya ponsel, tablet, dan lampu darurat menggunakan energi matahari langsung saat beraktivitas.',
    specLabel: '20.000mAh · Efisiensi Sel 23%',
    co2SavedPerYearKg: 28,
  },
  {
    id: 'bamboo-cutlery-set',
    name: 'Set Alat Makan Bambu & Sedotan Stainless',
    subtitle: 'Sendok, Garpu, Sumpit, Sedotan & Sikat',
    category: 'zerowaste',
    categoryLabel: 'Minim Sampah (Zero Waste)',
    price: 68000,
    plateType: 'bamboo-cutlery',
    envBenefit: 'Pengganti lengkap alat makan plastik sekali pakai dengan kantong gulung katun organik mudah dicuci.',
    specLabel: 'Bambu Moso · Baja Nirkarat 304',
    co2SavedPerYearKg: 14,
    plasticSavedPerYearUnits: 320,
  },
  {
    id: 'insulated-bottle-tote',
    name: 'Botol Minum Insulated & Tas Belanja Lipat Organik',
    subtitle: 'Botol 650ml + Tas Katun Lipat Saku',
    category: 'zerowaste',
    categoryLabel: 'Minim Sampah (Zero Waste)',
    price: 215000,
    plateType: 'bottle-tote',
    envBenefit: 'Menahan suhu dingin 24 jam dan menggantikan ratusan botol plastik serta kantong kresek belanja per tahun.',
    specLabel: 'Bebas BPA · Katun Organik 180gsm',
    co2SavedPerYearKg: 36,
    plasticSavedPerYearUnits: 480,
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
