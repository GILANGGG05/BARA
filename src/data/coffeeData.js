export const BRAND = {
  name: 'BARA',
  subtitle: 'Kopi Malam & Roastery',
  neighborhood: 'Cipete',
  region: 'Jakarta Selatan',
  hoursLabel: '17.00 hingga 01.00 WIB',
  openHour: 17,
  closeHour: 1,
  addressLine1: 'Jl. Cipete Raya No. 48',
  addressLine2: 'Kebayoran Baru, Jakarta Selatan 12410',
  mapsUrl: 'https://maps.google.com/?q=Cipete+Raya+Jakarta+Selatan',
  instagramUrl: 'https://instagram.com',
  instagramHandle: '@bara.roastery',
};

export const NAV_LEFT = [
  { href: '#menu', label: 'Menu Seduh' },
  { href: '#biji', label: 'Biji Kopi' },
];

export const NAV_RIGHT = [
  { href: '#ruang', label: 'Ruang' },
  { href: '#kunjungi', label: 'Kunjungi' },
];

export const NAV_LINKS = [...NAV_LEFT, ...NAV_RIGHT];

export const CATEGORIES = [
  { id: 'signature', label: 'Signature' },
  { id: 'manual', label: 'Manual Brew' },
  { id: 'espresso', label: 'Espresso' },
];

export const BREW_CREATIONS = [
  {
    id: 'asap-gula-aren',
    category: 'signature',
    name: 'Asap Gula Aren',
    method: 'Hangat atau dingin',
    tagline: 'Double ristretto dengan reduksi gula aren yang dibakar pelan.',
    description:
      'Ekstraksi ristretto pekat dipadukan reduksi gula aren organik berasap kayu manis, ditutup busa susu oat hangat yang halus.',
    notes: 'Gula aren bakar, kayu manis, lembut',
    origin: 'Racikan Flores & Gayo · 1.500 mdpl',
    baristaNote:
      'Paling nikmat diminum perlahan di saat awal ketika aroma asap tipisnya masih tertahan di permukaan.',
    image: '/images/signature.jpg',
  },
  {
    id: 'cascara-malam',
    category: 'signature',
    name: 'Cascara Malam',
    method: 'Seduh dingin 18 jam',
    tagline: 'Infusi kulit ceri kopi yang kering, segar, dan ringan.',
    description:
      'Kulit ceri Arabika Gayo kering matahari diseduh dingin semalaman bersama perasan limau dan gelembung soda tipis.',
    notes: 'Hibiscus, jeruk darah, segar',
    origin: 'Gayo Pantan Musara, Aceh · 1.600 mdpl',
    baristaNote:
      'Pilihan paling ringan di larut malam untuk merasakan sisi buah kopi tanpa beban pahit.',
    image: '/images/pour.jpg',
  },
  {
    id: 'bara-tonic',
    category: 'signature',
    name: 'Bara Tonic',
    method: 'Espresso dingin berlapis',
    tagline: 'Espresso single origin di atas tonik botani dan kulit jeruk bali.',
    description:
      'Espresso sangrai sedang dituang perlahan di atas es batu jernih dan tonik rempah untuk kontras pahit dan segar yang bersih.',
    notes: 'Jeruk bali, kakao gelap, bersih',
    origin: 'Ijen Raung, Jawa Timur · 1.450 mdpl',
    baristaNote:
      'Cukup sekali aduk agar minyak kulit jeruk bali menyatu pelan dengan crema.',
    image: '/images/espresso.jpg',
  },
  {
    id: 'gayo-pantan',
    category: 'manual',
    name: 'Gayo Pantan Musara',
    method: 'V60 Keramik',
    tagline: 'Aroma melati dan persik putih dari dataran tinggi Aceh Tengah.',
    description:
      'Diseduh dalam tiga tuangan pelan untuk menjaga kejernihan tekstur menyerupai teh dengan manis yang tinggal lama.',
    notes: 'Melati, persik putih, jernih',
    origin: 'Pantan Musara, Aceh · Washed · 1.600 mdpl',
    baristaNote:
      'Diamkan sebentar setelah dituang, manis buah persiknya baru mekar penuh saat suhu mulai turun.',
    image: '/images/hero.jpg',
  },
  {
    id: 'flores-manggarai',
    category: 'manual',
    name: 'Flores Manggarai',
    method: 'Kalita Wave',
    tagline: 'Cokelat hitam yang bulat dengan bisikan cengkeh dan gula merah.',
    description:
      'Dripper beralas datar menonjolkan tekstur lembut dan seimbang dari biji proses madu asal tanah vulkanik Manggarai.',
    notes: 'Cokelat hitam, cengkeh, gula merah',
    origin: 'Manggarai, NTT · Red Honey · 1.500 mdpl',
    baristaNote:
      'Teman paling tenang untuk obrolan pelan di meja bar ketika hujan turun di luar.',
    image: '/images/roast.jpg',
  },
  {
    id: 'ijen-raung',
    category: 'manual',
    name: 'Ijen Raung Natural',
    method: 'AeroPress',
    tagline: 'Buah beri gelap yang pekat dengan akhir rasa kakao sangrai.',
    description:
      'Biji proses natural yang dikeringkan utuh bersama daging buahnya, diekstraksi perlahan untuk lapisan rasa yang penuh.',
    notes: 'Blackberry, kakao sangrai, pekat',
    origin: 'Lereng Ijen, Jawa Timur · Natural · 1.450 mdpl',
    baristaNote:
      'Aroma fermentasi buah gelapnya langsung menyambut bahkan sebelum cangkir disentuh.',
    image: '/images/espresso.jpg',
  },
  {
    id: 'cortado-tembaga',
    category: 'espresso',
    name: 'Cortado Tembaga',
    method: 'Gelas 120 ml',
    tagline: 'Perbandingan seimbang espresso pekat dan susu hangat sutra.',
    description:
      'Susu dipanaskan lembut agar manis alaminya memeluk karakter kacang panggang dan karamel dari racikan rumah BARA.',
    notes: 'Hazelnut, karamel, lembut',
    origin: 'House Blend · Medium Roast',
    baristaNote:
      'Ukuran ringkas yang menjaga temperatur tetap pas dari tegukan pertama sampai akhir.',
    image: '/images/latte.jpg',
  },
  {
    id: 'piccolo-bara',
    category: 'espresso',
    name: 'Piccolo Bara',
    method: 'Gelas 90 ml',
    tagline: 'Ristretto padat dengan sedikit susu, kopi tetap memimpin.',
    description:
      'Diracik bagi penikmat kopi susu yang mencari intensitas sangrai lebih tegas dengan akhir rasa molase yang hangat.',
    notes: 'Almond panggang, molase, padat',
    origin: 'House Blend · Flores Dominan',
    baristaNote:
      'Disajikan dalam gelas berdinding tebal yang sudah dihangatkan di atas mesin espresso.',
    image: '/images/signature.jpg',
  },
  {
    id: 'long-black-malam',
    category: 'espresso',
    name: 'Long Black Malam',
    method: 'Ekstraksi ganda',
    tagline: 'Crema tembaga utuh di atas air hangat, jujur tanpa tambahan.',
    description:
      'Espresso diekstraksi langsung di atas air panas agar lapisan crema tetap utuh dan menghadirkan rasa kenari panggang yang bersih.',
    notes: 'Kenari panggang, manis pahit seimbang, bersih',
    origin: 'Single Origin Rotasi Mingguan',
    baristaNote:
      'Cara paling jujur untuk membaca karakter sangrai mingguan dari tungku kami.',
    image: '/images/espresso.jpg',
  },
];

export const ORIGINS = [
  {
    id: 'gayo',
    region: 'Gayo Pantan Musara',
    province: 'Aceh Tengah',
    meta: '1.600 mdpl · Fully Washed · Sangrai terang ke sedang',
    notes:
      'Aroma bunga melati dan buah persik putih dengan keasaman bersih menyerupai jeruk bergamot.',
  },
  {
    id: 'flores',
    region: 'Flores Manggarai',
    province: 'Nusa Tenggara Timur',
    meta: '1.500 mdpl · Red Honey · Sangrai sedang',
    notes:
      'Cokelat hitam yang bulat, sentuhan cengkeh lembut, dan manis gula merah yang tinggal lama.',
  },
  {
    id: 'ijen',
    region: 'Ijen Raung',
    province: 'Jawa Timur',
    meta: '1.450 mdpl · Natural · Sangrai sedang',
    notes:
      'Lapisan buah beri gelap matang, kakao sangrai, dan tekstur penuh seperti sirup.',
  },
];
