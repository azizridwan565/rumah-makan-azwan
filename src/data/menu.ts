export type MenuCategory = 'Semua' | 'Makanan' | 'Minuman';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: string;
  priceNumeric: number;
  description: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  alt: string;
}

export const BUSINESS_INFO = {
  name: 'Rumah Makan Azwan',
  slogan: 'Rasa Rumahan, Harga Bersahabat',
  whatsappNumberRaw: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  instagramHandle: '@rumahmakanazwan',
  instagramUrl: 'https://instagram.com/rumahmakanazwan',
  addressFull: 'Jl. Kemang Raya No. 48, Bangka, Mampang Prapatan, Jakarta Selatan 12730',
  addressShort: 'Jl. Kemang Raya No. 48, Jakarta Selatan 12730',
  areaLabel: 'Kemang Raya • Jakarta Selatan',
  coordinates: '6°15\'39"S 106°48\'54"E',
  openHours: 'Setiap Hari, 10.00 – 21.00 WIB',
  serviceMode: 'Makan di Tempat & Pesan Antar',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+No.+48,+Bangka,+Mampang+Prapatan,+Jakarta+Selatan+12730',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl.%20Kemang%20Raya%20No.%2048,%20Bangka,%20Mampang%20Prapatan,%20Jakarta%20Selatan&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function createWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    'Halo Rumah Makan Azwan, saya ingin bertanya atau memesan menu.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumberRaw}?text=${text}`;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'nasi-ayam-geprek',
    name: 'Nasi Ayam Geprek',
    category: 'Makanan',
    price: 'Rp15.000',
    priceNumeric: 15000,
    description:
      'Ayam goreng renyah berbalut sambal bawang ulek segar, disajikan bersama nasi putih pulen dan lalapan mentimun.',
    image: '/images/nasi-ayam-geprek.jpg',
    alt: 'Sepiring Nasi Ayam Geprek renyah dengan sambal bawang ulek, nasi putih pulen, dan lalapan mentimun',
  },
  {
    id: 'nasi-goreng-kampung',
    name: 'Nasi Goreng Kampung',
    category: 'Makanan',
    price: 'Rp18.000',
    priceNumeric: 18000,
    description:
      'Nasi goreng beraroma terasi dan bawang merah tumis dengan telur mata sapi, taburan bawang goreng, serta kerupuk renyah.',
    image: '/images/nasi-goreng-kampung.jpg',
    alt: 'Semangkuk Nasi Goreng Kampung tradisional dengan telur mata sapi, bawang goreng, dan kerupuk renyah',
  },
  {
    id: 'mie-goreng-spesial',
    name: 'Mie Goreng Spesial',
    category: 'Makanan',
    price: 'Rp15.000',
    priceNumeric: 15000,
    description:
      'Mie telur kenyal dimasak dengan kecap manis pilihan, suwiran ayam gurih, sawi hijau segar, dan telur goreng.',
    image: '/images/mie-goreng-spesial.jpg',
    alt: 'Seporsi Mie Goreng Spesial hangat dengan sawi hijau segar, suwiran ayam, telur goreng, dan kerupuk',
  },
  {
    id: 'risoles-mayo',
    name: 'Risoles Mayo',
    category: 'Makanan',
    price: 'Rp4.000',
    priceNumeric: 4000,
    description:
      'Kudapan kulit renyah keemasan berisi daging asap, telur rebus, dan saus mayonis lembut yang gurih.',
    image: '/images/risoles-mayo.jpg',
    alt: 'Kudapan Risoles Mayo renyah keemasan berisi daging asap, telur rebus, dan mayonis lembut di atas piring batu',
  },
  {
    id: 'es-kopi-susu-gula-aren',
    name: 'Es Kopi Susu Gula Aren',
    category: 'Minuman',
    price: 'Rp12.000',
    priceNumeric: 12000,
    description:
      'Perpaduan espresso sangrai medium, susu segar lembut, dan manis legit gula aren asli Nusantara.',
    image: '/images/es-kopi-susu.jpg',
    alt: 'Segelas Es Kopi Susu Gula Aren dingin dengan corak gula aren asli dan es batu kristal',
  },
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis',
    category: 'Minuman',
    price: 'Rp5.000',
    priceNumeric: 5000,
    description:
      'Seduhan daun teh melati pilihan yang harum dan menyegarkan, disajikan dingin dengan es batu kristal.',
    image: '/images/es-teh-manis.jpg',
    alt: 'Segelas Es Teh Manis dingin yang jernih dan menyegarkan dengan es batu kristal',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'galeri-ruang-makan',
    title: 'Suasana Ruang Makan Malam',
    caption:
      'Ruang makan bernuansa tembaga dan kayu gelap yang tenang untuk bersantap bersama keluarga maupun rekan kerja.',
    category: 'Suasana',
    image: '/images/ruang-makan.jpg',
    alt: 'Interior ruang makan Rumah Makan Azwan yang hangat dengan pencahayaan lampu gantung tembaga',
  },
  {
    id: 'galeri-bumbu-segar',
    title: 'Racikan Bumbu Segar Harian',
    caption:
      'Setiap pagi dapur kami mengolah bawang merah, cabai, kemiri, dan rempah Nusantara pilihan tanpa pengawet.',
    category: 'Dapur',
    image: '/images/bumbu-rempah.jpg',
    alt: 'Aneka bumbu dapur segar dan rempah Nusantara dalam wadah tembaga di atas meja batu gelap',
  },
  {
    id: 'galeri-nasi-goreng',
    title: 'Nasi Goreng Kampung Hangat',
    caption:
      'Menu favorit sepanjang masa yang dimasak langsung per porsi agar aroma tumisan tetap terjaga.',
    category: 'Hidangan',
    image: '/images/nasi-goreng-kampung.jpg',
    alt: 'Sajian Nasi Goreng Kampung panas dengan telur mata sapi setengah matang dan kerupuk',
  },
  {
    id: 'galeri-keluarga',
    title: 'Kehangatan Meja Keluarga',
    caption:
      'Kenyamanan bersantap santai yang cocok untuk makan siang mahasiswa, pekerja kantoran, hingga acara keluarga.',
    category: 'Kebersamaan',
    image: '/images/suasana-keluarga.jpg',
    alt: 'Keluarga dan tamu menikmati makan malam hangat di meja kayu Rumah Makan Azwan',
  },
  {
    id: 'galeri-kopi-aren',
    title: 'Es Kopi Susu Gula Aren',
    caption:
      'Minuman kopi susu racikan rumahan dengan gula aren asli yang seimbang dan menyegarkan.',
    category: 'Minuman',
    image: '/images/es-kopi-susu.jpg',
    alt: 'Potret segelas Es Kopi Susu Gula Aren dingin di atas meja kayu gelap',
  },
  {
    id: 'galeri-hidangan-meja',
    title: 'Aneka Sajian Nusantara',
    caption:
      'Pilihan lauk pauk, kudapan, dan minuman segar siap dipesan untuk santap di tempat maupun paket acara.',
    category: 'Hidangan',
    image: '/images/hero-feast.jpg',
    alt: 'Berbagai hidangan khas Rumah Makan Azwan tertata rapi di atas meja jamuan gelap',
  },
];
