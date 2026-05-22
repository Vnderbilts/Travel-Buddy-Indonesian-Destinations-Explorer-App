// Data destinasi hardcoded di sini sementara belum ada backend.
// Kalau nanti integrasi API, cukup replace dengan fetch() dan shape-nya tetap sama.
// Pakai Unsplash URL supaya gambar reliable tanpa perlu bundle asset lokal.
// Parameter ?w=800 untuk mengontrol ukuran download, hemat bandwidth user.

export const DESTINATION_LIST = [
  {
    id: 'dest_001',
    name: 'Raja Ampat',
    location: 'Papua Barat, Indonesia',
    region: 'Indonesia',
    price: 3200000,
    rating: 4.9,
    reviewCount: 2841,
    duration: '5-7 hari',
    category: 'Pantai & Laut',
    isTrending: true,
    image:
      'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
      'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80',
    ],
    description:
      'Raja Ampat adalah surga tersembunyi di ujung timur Indonesia yang menyimpan keanekaragaman hayati laut terkaya di planet ini. Lebih dari 1.500 spesies ikan dan 600 jenis karang hidup di perairan kristalnya. Di sini, snorkeling bahkan di kedalaman 1 meter sudah bisa menemukan kehidupan yang luar biasa — sesuatu yang tidak akan kamu temukan di tempat lain di dunia.',
    highlights: ['Snorkeling & Diving', 'Island Hopping', 'Bird of Paradise', 'Sunset Cruise'],
    bestSeason: 'Oktober - April',
  },
  {
    id: 'dest_002',
    name: 'Ubud',
    location: 'Bali, Indonesia',
    region: 'Indonesia',
    price: 1500000,
    rating: 4.8,
    reviewCount: 5621,
    duration: '3-5 hari',
    category: 'Budaya & Alam',
    isTrending: true,
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80',
    ],
    description:
      'Ubud adalah jantung budaya Bali — kota di mana seni, spiritualitas, dan alam hidup berdampingan dalam harmoni yang nyaris magis. Sawah terasering Tegalalang, Monkey Forest yang rimbun, dan ratusan galeri seni lokal menjadikan Ubud berbeda dari resort pantai Bali pada umumnya. Ini adalah Bali yang sesungguhnya.',
    highlights: ['Tegalalang Rice Terrace', 'Monkey Forest', 'Art Galleries', 'Cooking Class'],
    bestSeason: 'April - Oktober',
  },
  {
    id: 'dest_003',
    name: 'Komodo Island',
    location: 'Nusa Tenggara Timur, Indonesia',
    region: 'Indonesia',
    price: 2800000,
    rating: 4.7,
    reviewCount: 1983,
    duration: '3-4 hari',
    category: 'Wildlife & Adventure',
    isTrending: false,
    image:
      'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800&q=80',
    gallery: [],
    description:
      'Taman Nasional Komodo adalah satu-satunya tempat di Bumi di mana kamu bisa menyaksikan Komodo — biawak terbesar yang masih hidup — di habitat aslinya. Tapi jangan cuma fokus pada dragonnya. Perairan di sekitar pulau ini adalah spot diving world-class dengan manta ray, pari, dan ikan paus yang kerap terlihat. Pink Beach-nya? Iconic.',
    highlights: ['Komodo Dragon Trek', 'Pink Beach', 'Manta Ray Diving', 'Padar Island Viewpoint'],
    bestSeason: 'April - Desember',
  },
  {
    id: 'dest_004',
    name: 'Danau Toba',
    location: 'Sumatera Utara, Indonesia',
    region: 'Indonesia',
    price: 900000,
    rating: 4.6,
    reviewCount: 3102,
    duration: '3-5 hari',
    category: 'Alam & Budaya',
    isTrending: false,
    image:
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80',
    gallery: [],
    description:
      'Danau Toba adalah danau vulkanik terbesar di dunia — sisa letusan supervulkan 74.000 tahun lalu yang mengubah iklim Bumi. Di tengahnya berdiri Pulau Samosir, pusat budaya Batak yang kaya tradisi, rumah adat, dan musik gondang yang merinding. Udaranya sejuk, pemandangannya megah, dan masyarakatnya hangat.',
    highlights: ['Pulau Samosir', 'Desa Tomok', 'Budaya Batak', 'Air Panas Pangururan'],
    bestSeason: 'Juni - September',
  },
  {
    id: 'dest_005',
    name: 'Yogyakarta',
    location: 'Daerah Istimewa Yogyakarta, Indonesia',
    region: 'Indonesia',
    price: 800000,
    rating: 4.8,
    reviewCount: 7840,
    duration: '3-4 hari',
    category: 'Heritage & Kuliner',
    isTrending: true,
    image:
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f11?w=800&q=80',
    gallery: [],
    description:
      'Yogyakarta — atau "Jogja" bagi yang akrab — adalah kota dengan densitas warisan budaya yang mungkin tertinggi di Indonesia. Borobudur yang megah, Prambanan yang dramatis, Keraton yang hidup, dan Malioboro yang tak pernah tidur. Ditambah gudeg, bakpia, dan wedang ronde yang bikin susah pulang.',
    highlights: ['Borobudur', 'Prambanan', 'Keraton Yogyakarta', 'Malioboro Street'],
    bestSeason: 'Sepanjang tahun',
  },
  {
    id: 'dest_006',
    name: 'Labuan Bajo',
    location: 'Nusa Tenggara Timur, Indonesia',
    region: 'Indonesia',
    price: 2500000,
    rating: 4.7,
    reviewCount: 2290,
    duration: '4-6 hari',
    category: 'Pantai & Adventure',
    isTrending: true,
    image:
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
    gallery: [],
    description:
      'Labuan Bajo adalah gerbang menuju kepulauan Komodo yang kini naik kelas jadi destinasi premium Indonesia. Sunset di atas kapal phinisi, liveaboard menyusuri pulau-pulau berbukitan dramatis, dan underwater landscape yang konsisten masuk top 10 dunia. Infrastruktur terus berkembang, tapi aura adventure-nya tetap terjaga.',
    highlights: ['Liveaboard Komodo', 'Goa Batu Cermin', 'Sunset Phinisi', 'Pulau Kanawa'],
    bestSeason: 'April - November',
  },
  {
    id: 'dest_007',
    name: 'Wakatobi',
    location: 'Sulawesi Tenggara, Indonesia',
    region: 'Indonesia',
    price: 3500000,
    rating: 4.9,
    reviewCount: 876,
    duration: '5-7 hari',
    category: 'Diving & Laut',
    isTrending: false,
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    gallery: [],
    description:
      'Wakatobi adalah akronim dari empat pulau utama — Wangi-Wangi, Kaledupa, Tomia, dan Binongko. Bagi komunitas diving global, ini adalah pilgrimage destination. World Wildlife Fund menyebutnya sebagai salah satu ekosistem terumbu karang paling kritis dan terpenting di dunia. Visibilitas air bisa mencapai 30-40 meter.',
    highlights: ['World-class Diving', 'Coral Triangle', 'Traditional Bajo Village', 'Pristine Beaches'],
    bestSeason: 'Oktober - Mei',
  },
  {
    id: 'dest_008',
    name: 'Bromo Tengger Semeru',
    location: 'Jawa Timur, Indonesia',
    region: 'Indonesia',
    price: 650000,
    rating: 4.8,
    reviewCount: 9120,
    duration: '2-3 hari',
    category: 'Gunung & Alam',
    isTrending: true,
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    gallery: [],
    description:
      'Gunung Bromo adalah salah satu pemandangan paling iconic di Indonesia — kaldera raksasa dikelilingi "lautan pasir", dengan kerucut vulkanik Bromo yang berasap di tengahnya dan puncak Semeru (tertinggi di Jawa) menjulang di kejauhan. Sunrise dari Penanjakan saat golden hour adalah pengalaman yang tidak terlupakan seumur hidup.',
    highlights: ['Sunrise Penanjakan', 'Kawah Bromo', 'Lautan Pasir', 'Bukit Teletubbies'],
    bestSeason: 'April - Oktober',
  },
  {
    id: 'dest_009',
    name: 'Lombok & Rinjani',
    location: 'Nusa Tenggara Barat, Indonesia',
    region: 'Indonesia',
    price: 1800000,
    rating: 4.7,
    reviewCount: 4320,
    duration: '4-6 hari',
    category: 'Gunung & Pantai',
    isTrending: false,
    image:
      'https://images.unsplash.com/photo-1504214208698-ea446addff8b?w=800&q=80',
    gallery: [],
    description:
      'Lombok menawarkan dua dunia dalam satu pulau — pantai selatan yang raw dan bertenaga seperti Selong Belanak dan Mawun, serta Gunung Rinjani di utara yang menjadi salah satu trekking destination paling epic di Asia Tenggara. Danau Segara Anak di kaldera Rinjani pada ketinggian 2.000 mdpl adalah reward yang sepadan untuk 2-3 hari pendakian.',
    highlights: ['Rinjani Trekking', 'Segara Anak Lake', 'Selong Belanak Beach', 'Gili Islands'],
    bestSeason: 'Juni - Oktober',
  },
];

// Format harga ke rupiah — ini lebih proper daripada hardcode format di masing-masing
// component. Kalau nanti mau multi-currency, tinggal extend sini.
export const formatPrice = (priceInRupiah) => {
  if (!priceInRupiah || typeof priceInRupiah !== 'number') return 'Harga tidak tersedia';

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(priceInRupiah);
};
