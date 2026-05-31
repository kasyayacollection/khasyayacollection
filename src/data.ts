import { Product, BlogPost, Voucher } from './types';

export const HERO_BANNER_SRC = '/src/assets/images/khasyaya_hero_banner_1780193100928.png';
export const ABOUT_BOUTIQUE_SRC = '/src/assets/images/khasyaya_boutique_1780193120585.png';

export const DUMMY_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Gamis Safia Silk Premium',
    category: 'Gamis',
    price: 499000,
    originalPrice: 585000,
    rating: 4.9,
    reviewCount: 124,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Cream', 'Beige', 'Rose Gold', 'Sage Green'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 15,
    description: 'Rasakan keanggunan sejati bersama Gamis Safia Silk. Potongan loose fit khas A-line memberikan siluet anggun secara instant tanpa memperlihatkan lekuk tubuh. Berbahan mulberry silk grade A yang halus, jatuh menyapu lantai dengan kemilau mutiara yang berkelas.',
    material: 'Mulberry Silk Premium Grade A (Karakteristik: berkilau lembut, sangat adem, berserat rapat, serat dingin di kulit, dan tidak menerawang)',
    details: [
      'Resleting depan (Busui Friendly)',
      'Lengan kerut karet elastis dengan ruffles kecil (Wudhu Friendly)',
      'Saku tersembunyi di bagian kanan',
      'Tali serut lepas-pasang di bagian pinggang untuk menyesuaikan lekukan'
    ],
    isPopular: true,
    isNew: false,
    reviews: [
      { id: 'rev-1-1', user: 'Fatimah Az-Zahra', rating: 5, date: '28 Mei 2026', comment: 'Bahan silk-nya premium banget! Tidak licin dan jatuhannya anggun sekali pas dipakai di acara formal keluarga.' },
      { id: 'rev-1-2', user: 'Siti Rahma', rating: 5, date: '15 Mei 2026', comment: 'Warnanya soft sesuai foto. Busui friendly memudahkan menyusui di luar rumah.' },
      { id: 'rev-1-3', user: 'Zulaikha', rating: 4.8, date: '10 Mei 2026', comment: 'Ukuran M pas banget buat tinggiku 160cm. Bahan super adem di cuaca panas.' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Dress Khadijah Premium Abaya',
    category: 'Dress',
    price: 525000,
    originalPrice: 620000,
    rating: 4.9,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1608748036192-36c927f8a379?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572451479139-6a308211d8be?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Charcoal Black', 'Warm Beige', 'Deep Navy'],
    sizes: ['M', 'L', 'XL'],
    stock: 22,
    description: 'Terinspirasi dari keanggunan wanita Madinah, Dress Khadijah menghadirkan desain abaya modern dengan aksen brukat jaring halus di lengan. Dilengkapi manset zipper yang eksklusif, cocok untuk ibadah maupun pesta formal pernikahan.',
    material: 'Premium Jetblack Arab & French Lace Brocade (Hitam pekat, sangat flowy, adem maksimal, anti kusut dan menyerap keringat)',
    details: [
      'Model loose abaya syar\'i lebar klok lebar 3 meter',
      'Resleting jepang sembunyi di dada depan',
      'Manset tangan dilengkapi zipper logam eksklusif tahan karat',
      'Variasi bordir lace hitam di bagian pergelangan tangan'
    ],
    isPopular: true,
    isNew: false,
    reviews: [
      { id: 'rev-2-1', user: 'Nurmila Sari', rating: 5, date: '29 Mei 2026', comment: 'Abaya tercantik yang pernah saya punya! Jetblack-nya pekat sekali dan dingin pas bersentuhan dengan kulit.' },
      { id: 'rev-2-2', user: 'Azizah H.', rating: 5, date: '22 Mei 2026', comment: 'Lebar bawah abayanya pas banget buat melangkah, tidak bikin keselimpet. Sangat mewah.' }
    ]
  },
  {
    id: 'prod-3',
    name: 'Tunik Naira Floral Brocade',
    category: 'Tunik',
    price: 345000,
    originalPrice: 395000,
    rating: 4.8,
    reviewCount: 86,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Blush Pink', 'Champagne', 'Soft Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 12,
    description: 'Tunik modern dengan motif brokat bordir floral premium dan furing berkualitas tinggi yang dingin. Memiliki kancing bungkus di depan yang estetik, sangat pas disandingkan dengan rok plisket atau celana palazzo untuk tampilan semi-formal.',
    material: 'Organza Soft Jasmine Border & Ceruty Armani Furing (Halus, bertekstur timbul brokat bordir mewah, dalaman super lembut tidak gatal)',
    details: [
      'Kancing bungkus hidup (Full kancing depan)',
      'Lengan manset kancing satu',
      'Kerah ciangi tegak memberikan kesan leher jenjang',
      'Keliling pinggul melebar (A Line fit, menutup bokong dengan aman)'
    ],
    isPopular: false,
    isNew: true,
    reviews: [
      { id: 'rev-3-1', user: 'Hanifa', rating: 5, date: '12 Mei 2026', comment: 'Bordirannya rapi tidak gampang berantakan benangnya. Warna Blush Pink-nya manis banget manis dipandang.' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Set Outfit Aisyah Pleated Lino',
    category: 'Set Outfit',
    price: 489000,
    originalPrice: 550000,
    rating: 4.9,
    reviewCount: 74,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Cocoa', 'Stone Gray', 'Olive Sage'],
    sizes: ['M', 'L'],
    stock: 8,
    description: 'Setelan praktis premium yang terdiri atas kemeja tunik loose pleated dan celana kulot lebar senada. Menghadirkan kenyamanan bersantai maupun bepergian tanpa ragu mencocokkan atasan dan bawahan.',
    material: 'Premium Crinkle Linen Pleated (Serat linen alami berkerut estetik, ironless tidak perlu disetrika, sejuk dan menyerap keringat)',
    details: [
      'Atasan model kemeja tunik kancing dalam tersembunyi',
      'Celana kulot lebar dengan pinggang karet penuh berkombinasi tali serut',
      'Saku hidup fungsional kanan-kiri di celana',
      'Tekstur crinkle vertikal memberikan ilusi tubuh lebih tinggi'
    ],
    isPopular: true,
    isNew: true,
    reviews: [
      { id: 'rev-4-1', user: 'Dian Permatasari', rating: 5, date: '21 Mei 2026', comment: 'Praktis banget gak perlu disetrika tinggal pakai! Bahannya super jatuh dan tebalnya pas.' }
    ]
  },
  {
    id: 'prod-5',
    name: 'Hijab Syar\'i Medina Signature',
    category: 'Hijab',
    price: 185000,
    originalPrice: 220000,
    rating: 4.9,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Mauve Wood', 'Milk Tea', 'Vanilla Cream', 'Deep Onyx'],
    sizes: ['One Size (L-XL syar\'i)'],
    stock: 50,
    description: 'Khimar syar\'i instan dua layer dengan soft ped antem (anti tembem) khas Khasyaya yang membingkai wajah Anda secara sempurna dan rapi sepanjang hari. Memiliki belahan pundak yang memudahkan gerakan tangan.',
    material: 'Ceruty Baby Doll Ultimate (Tekstur pasir halus khas ceruti, kelenturan pas, jatuh berkibar indah dua layer tebal anti terawang)',
    details: [
      'Pad busa tipis bertekstur lentur antem pas di pipi',
      'Aksen jahit kelim tepi butik super tipis dan rapi',
      'Panjang depan 95cm, panjang belakang 135cm menutup dada dan bokong sempurna',
      'Bahan stretch dua arah berpori adem'
    ],
    isPopular: true,
    isNew: false,
    reviews: [
      { id: 'rev-5-1', user: 'Karimah Ustazah', rating: 5, date: '30 Mei 2026', comment: 'Rekomendasi buat khimar syar\'i harian. Pednya pas banget membingkai wajah saya yang bulat jadi kelihatan tirus.' }
    ]
  },
  {
    id: 'prod-6',
    name: 'Abaya Ameera Velvet Jetblack',
    category: 'Gamis',
    price: 599000,
    originalPrice: 695000,
    rating: 5.0,
    reviewCount: 42,
    images: [
      'https://images.unsplash.com/photo-1572451479139-6a308211d8be?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Midnight Black', 'Gold-trimmed Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 6,
    description: 'Mahakarya eksklusif Abaya Ameera memadukan kepekatan kain Jetblack premium dengan jahitan bordir emas softgold handmade yang elegan di bagian lipatan belahan luar dada. Sangat elegan untuk menghadiri hari raya Idul Fitri maupun acara perkawinan kolosal.',
    material: 'Premium Heavy Jetblack Arabica & Gold Zari Thread Embroidary (Sangat pekat, berkelas berat jatuh, serat tenun halus anti-gerah)',
    details: [
      'Sistem kancing jepret dalam di belahan depan (bisa dipakai outer / abaya tertutup)',
      'Aplikasi manik mutiara jepang premium tahan luntur warna',
      'Bordiran jahitan rapat anti berserabut meski dicuci berkali-kali',
      'Termasuk belt ikat pinggang opsional yang elegan'
    ],
    isPopular: true,
    isNew: true,
    reviews: [
      { id: 'rev-6-1', user: 'Amina Bahar', rating: 5, date: '25 Mei 2026', comment: 'Kualitas butik bintang lima! Bordiran benang emas soft gold-nya sangat subtle dan tidak norak.' }
    ]
  },
  {
    id: 'prod-7',
    name: 'Dress Zahra Silk Satin Gown',
    category: 'Dress',
    price: 415000,
    originalPrice: 475000,
    rating: 4.7,
    reviewCount: 39,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Emerald Green', 'Soft Lilac', 'Rose Gold'],
    sizes: ['M', 'L', 'XL'],
    stock: 14,
    description: 'Gaun satin silk serbaguna dengan aksen drapery di dada yang memberikan bayangan layer anggun. Dilengkapi aksen lengan trompet berkancing mutiara, sangat feminin dan mempesona.',
    material: 'Premium Silk Satin Armani (Flowy berkilau doff eksklusif, permukaan selembut sutra, ketebalan kain tinggi aman dari terawang)',
    details: [
      'Aksen drapery lipatan pleats mewah di dada kiri',
      'Resleting punggung panjang 50cm untuk kemudahan berpakaian',
      'Wudhu friendly dengan manset kancing mutiara di pergelangan tangan',
      'Rok bawah lebar payung ruffles melingkar lebar'
    ],
    isPopular: false,
    isNew: true,
    reviews: [
      { id: 'rev-7-1', user: 'Wardah S.', rating: 4.8, date: '18 Mei 2026', comment: 'Satinnya jatuh dan dingin tidak membuat gerah. Emerald Green-nya anggun sekali saat dipakai kondangan.' }
    ]
  },
  {
    id: 'prod-8',
    name: 'Tunik Arisha Linen Minimalist',
    category: 'Tunik',
    price: 285000,
    originalPrice: 320000,
    rating: 4.8,
    reviewCount: 53,
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e96802613?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Oatmeal Sand', 'Sage Green', 'Pure White'],
    sizes: ['S', 'M', 'L'],
    stock: 18,
    description: 'Tunik kemeja berpotongan asimetris modern yang santai namun tetap sopan dan profesional. Berdaya guna tinggi sebagai busana kantoran maupun jalan sore di mall.',
    material: 'Linen Slub Premium (Serat alami bintik elegan, sirkulasi udara luar biasa baik, makin dicuci makin lembut kulit)',
    details: [
      'Potongan bawah asimetris (Bagian belakang lebih panjang daripada depan)',
      'Kerah kemeja klasik tegas berkelas',
      'Kancing dada aktif (Busui friendly)',
      'Aksen lipatan belakang memberikan ruang melangkah luas'
    ],
    isPopular: false,
    isNew: false,
    reviews: [
      { id: 'rev-8-1', user: 'Indah Kusuma', rating: 4.9, date: '14 Mei 2026', comment: 'Linennya juara tebal dan adem. Warnanya oatmeal klasik sangat netral dipadupadankan dengan celana kulot hitam.' }
    ]
  },
  {
    id: 'prod-9',
    name: 'Hijab Pashmina Silk Luxury',
    category: 'Hijab',
    price: 125000,
    originalPrice: 150000,
    rating: 4.8,
    reviewCount: 112,
    images: [
      'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Beige Pearl', 'Soft Taupe', 'Mocco', 'Silver Mist'],
    sizes: ['180 x 75 cm'],
    stock: 45,
    description: 'Pashmina berbahan silk premium bertekstur kerut halus crinkle silk khas butik internasional. Kemilau silk-nya doff ramah kamera, tidak menerawang, sangat gampang dibentuk dan berdiri tegak sempurna di dahi.',
    material: 'Crinkle Silk Organza Armani (Serat crinkle alami berkilau mutiara ringan pas dibentuk tanpa disetrika licin)',
    details: [
      'Finishing jahit tepi butik super rapat nan rapi (bukan neci)',
      'Tekstur berserat rapat anti-geser sehingga tidak memerlukan banyak jarum pentul',
      'Kemasan pouch transparan zipper eksklusif mewah bermerk Khasyaya',
      'Panjang ekstra memudahkan kreasi lilitan syar\'i menutupi dada'
    ],
    isPopular: false,
    isNew: true,
    reviews: [
      { id: 'rev-9-1', user: 'Laila Husna', rating: 5, date: '24 Mei 2026', comment: 'Pashmina silk ternyaman yang pernah kubeli! Gampang tegak di dahi dan berkilau mewah tapi gak licin.' }
    ]
  },
  {
    id: 'prod-10',
    name: 'Kulot Set Marwa Cotton Premium',
    category: 'Set Outfit',
    price: 435000,
    originalPrice: 499000,
    rating: 4.7,
    reviewCount: 31,
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Terracotta', 'Beige Sand', 'Olive Slate'],
    sizes: ['M', 'L', 'XL'],
    stock: 10,
    description: 'Sambut hari aktif Anda dengan Setelan Marwa. Memadukan atasan tunik berkantung saku depan kasual dengan celana kulot longgar berbahan katun rami premium yang super adem.',
    material: 'Premium Cotton Rami (Serat rami katun alami yang tebal kokoh, struktur berongga napas sirkulasi silir alami)',
    details: [
      'Kantung saku kargo depan kiri-kanan baju tunik',
      'Lengan variasi tali kancing (bisa digulung santai)',
      'Celana kulot longgar anti ketat paha',
      'Penyetelan pinggang serut karet anti-begah'
    ],
    isPopular: false,
    isNew: false,
    reviews: [
      { id: 'rev-10-1', user: 'Mega Utami', rating: 4.7, date: '11 Mei 2026', comment: 'Nyaman dipakai jalan-hari. Warnanya Terracotta hangat dan memikat, kainnya adem berserat rami alami.' }
    ]
  },
  {
    id: 'prod-11',
    name: 'Aksesoris Bros Khasyaya Flora',
    category: 'Aksesoris',
    price: 85000,
    originalPrice: 110000,
    rating: 4.9,
    reviewCount: 168,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['RoseGold Plated', 'Gold Plated', 'Silver Plated'],
    sizes: ['One Size (Diameter 4.5 cm)'],
    stock: 60,
    description: 'Sempurnakan gaya berbusana syar\'i Anda dengan Bros Flora berukir motif bunga anggun berhias mutiara air tawar dan kristal kilau zirkon premium. Didesain dengan jarum peniti tajam kelas medis yang tidak merusak serat kain jilbab Anda.',
    material: 'Titanium Base dengan Gold/Rose-Gold Coating & Premium Mutiara Air Tawar Sintetis dan Zirconia Crystal',
    details: [
      'Jarum pin baja karbon super tajam antikarat dan antiselip jaring jilbab',
      'Kilau kristal zirkon berkilau tajam tahan redup',
      'Dilengkapi kotak beludru merah marun eksklusif dengan bantalan empuk sutera',
      'Ukiran logo laser halus "Khasyaya" di penahan belakang'
    ],
    isPopular: true,
    isNew: false,
    reviews: [
      { id: 'rev-11-1', user: 'Rina Herawati', rating: 5, date: '27 Mei 2026', comment: 'Brosnya elegan sangat premium berkilau pas diterpa cahaya matahari. Penitiknya tajam tidak membuat pashmina silk kesayangan robek.' }
    ]
  },
  {
    id: 'prod-12',
    name: 'Khasyaya Pearl Choker Pin',
    category: 'Aksesoris',
    price: 95000,
    originalPrice: 130000,
    rating: 4.8,
    reviewCount: 45,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Off-White Pearl', 'Warm Gold Plated'],
    sizes: ['One Size'],
    stock: 25,
    description: 'Pin mutiara berderet elegan ala butik modern untuk menjepit pashmina lilit syar\'i Anda di pundak kanan-kiri. Memberikan kesan rapi, mewah, dan menahan pashmina Anda tetap berkisar anggun.',
    material: 'Air Tawar Pearl & Stainless Steel Pin Medical-Grade',
    details: [
      'Pin penyangga ultra-tipis aman bagi serat benang halus',
      'Mutiara air tawar berukuran presisi 8mm mengkilap',
      'Aman dipakai harian anti karat meski terkena cipratan air wudhu',
      'Terdapat karet pengaman penutup pentul jarum'
    ],
    isPopular: false,
    isNew: true,
    reviews: [
      { id: 'rev-12-1', user: 'Nadia Ambar', rating: 5, date: '19 Mei 2026', comment: 'Cantik sekali disematkan di bahu pas pakai abaya hitam. Jilbab pashmina jadi kelihatan berkelas!' }
    ]
  }
];

export const DUMMY_BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: '5 Kunci Memilih Gamis Muslimah yang Nyaman untuk Cuaca Tropis',
    excerpt: 'Jangan sampai kegiatan ibadah dan silaturahmi terganggu karena gerah. Ketahui cara mengenali serat benang dan jenis paduan kain syar’i ternyaman.',
    content: `Memilih pakaian muslimah di iklim tropis seperti Indonesia memerlukan kejelian tinggi. Pakaian yang panjang dan tertutup rapat gampang menimbulkan rasa gerah jika salah memilih kain. Berikut adalah 5 tips kurasi fashion dari Khasyaya Collection untuk Anda:

1. **Prioritaskan Serat Alami (Natural Fibers):**
Bahan seperti mulberry silk, linen rami, dan serat katun murni memiliki celah udara mikro alami yang membiarkan kulit bernapas lekas menyerap keringat.

2. **Ketahui Ketebalan & Kerapatan Tenunan:**
Kain yang bagus haruslah 'adem' namun berserat rapat tinggi agar aman dari terawang tanpa harus dilapisi furing bertumpuk yang memicu panas tubuh berlebih.

3. **Gunakan Potongan Loose Fit (A-Line atau Abaya):**
Gamis atau abaya lebar siluet klok tidak hanya menjaga syar'i-mu melainkan mempermudah sirkulasi angin berputar bebas saat melangkah di luar ruangan.

4. **Pilih Warna Netral yang Cerah:**
Warna cream, beige, soft gold, dan putih terbukti memantulkan radiasi sinar matahari, beda halnya dengan warna pekat gelap yang cenderung menyerap gelombang panas matahari.

5. **Lengan Berkaret elastis atau Zipper (Wudhu Friendly):**
Dukung mobilitas harian beribadah Anda dengan memilih dres atau gamis berspek wudhu-friendly agar praktis digulung tanpa merusak lipatan modis di lengan.`,
    category: 'Tips Fashion',
    date: '30 Mei 2026',
    author: 'Khansa Khairunnisa',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80',
    readTime: '4 menit baca'
  },
  {
    id: 'blog-2',
    title: 'Inspirasi Padupadan Tunik dan Kulot untuk Tampilan Kantor yang Sopan & Elegan',
    excerpt: 'Tampil profesional di kantor tanpa kehilangan sentuhan syar’i. Berikut referensi mix & match tunik asimetris rami dan celana kulot lebar modern.',
    content: `Menghadiri agenda meeting penting hingga tugas lapangan tentu menantang wanita karier muslimah untuk tampil profesional sekaligus sopan menutup aurat secara sempurna.

Kuncinya terletak pada integrasi **Tunik Asimetris Minimalis** dengan **Celana Kulot Lebar**.

Mengapa paduan ini disukai?
- **Siluet Jenjang Tinggi:** Tunik yang berakhir di atas lutut dan melebar di pinggul dipadu dengan kulot lebar pinggang tinggi menyamarkan garis pinggang-paha seraya menambah ilusi tubuh tegak berwibawa.
- **Kenyamanan Gerakan Penuh:** Dibanding rok span ketat yang menghambat gerak melangkah, kulot lebar berayun ramah fleksibel untuk berpindah moda transportasi publik seharian.

**Tips Warna Koordinatif:**
Pilihlah nuansa bumi (Earth tone) seperti Oatmeal Sand, Sage Green, Cocoa, atau Stone Gray. Pasangkan hijab pashmina silk bernada Beige mutiara bertekstur lipit tipis untuk memicu impresi rapi berkelas tanpa berlebihan. Dukung penampilan Anda dengan sepatu pantofel soft padding bertumit rendah dan jam tangan elegan.`,
    category: 'Inspirasi Outfit',
    date: '25 Mei 2026',
    author: 'Sania Mumtaz',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
    readTime: '3 menit baca'
  },
  {
    id: 'blog-3',
    title: 'Tren Hijab Pashmina Silk Mutiara Terkini: Gaya Syar’i Menutup Dada Tanpa Ribet',
    excerpt: 'Pashmina sutra berkilau kini menguasai tren peragaan busana modern. Intip panduan melilit syar’i yang tahan seharian memakai bantuan aksesori pin peniti titanium mewah.',
    content: `Hijab pashmina tidak lagi identik sebagai hijab tipis serba jarum melilit leher ketat. Melalui pashmina berukuran panjang ekstra 180 x 75 cm berbahan Crinkle Silk, gaya syar'i modern kini terwujud instan.

**Langkah Lilitan Pashmina Syar'i Khasyaya:**
1. Letakkan pashmina di atas kepala dengan sisi kanan lebih panjang dibanding sisi kiri (Perbandingan 1:3).
2. Sematkan jarum pentul tajam berkualitas medis di dagu bawah secara presisi.
3. Ambil sisi sebelah pendek (kiri), sematkan menyilang rapi ke pundak sisi kanan di dalam baju Anda.
4. Bawa helai bagian panjang (kanan), putar melingkari atas kepala Anda menuju pundak kiri luar.
5. Biarkan helainya tergerai menutupi dada secara natural. Sempurnakan dengan menyematkan **Aksesoris Bros Khasyaya Flora** emas di pundak sebelah kiri untuk mengunci helai pashmina agar tahan tiupan angin.

Tampilan berkilau sutra doff berkerut alami akan memendarkan rona wajah terpapar kosmetik natural Anda demi pancaran aura solehah modern yang berkelas!`,
    category: 'Tren Fashion',
    date: '18 Mei 2026',
    author: 'Aisyah Siregar',
    image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800&auto=format&fit=crop&q=80',
    readTime: '5 menit baca'
  }
];

export const VOUCHERS: Voucher[] = [
  {
    code: 'KHASYAYABEAUTY',
    discountType: 'percentage',
    value: 10,
    minPurchase: 300000,
    description: 'Diskon 10% untuk pembelanjaan minimal Rp 300.000'
  },
  {
    code: 'HIJABBARKAH',
    discountType: 'fixed',
    value: 25000,
    minPurchase: 150000,
    description: 'Diskon Rp 25.000 untuk pembelian minimal Rp 150.000'
  }
];
