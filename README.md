# Rumah Makan Azwan

Website profil resmi untuk **Rumah Makan Azwan** — *"Rasa Rumahan, Harga Bersahabat"*.  
Dibangun dengan React.js, Vite, TypeScript, dan Tailwind CSS v4.

## Fitur Utama

- **Home**: Banner jamuan makanan khas rumahan, slogan utama, dan tombol pemesanan cepat via WhatsApp.
- **Tentang Kami**: Cerita dapur keluarga, 3 keunggulan utama (*Bumbu Segar Harian*, *Resep Autentik*, *Harga Bersahabat*), serta informasi jam buka harian.
- **Produk / Menu Pilihan**: Daftar lengkap menu makanan dan minuman dengan foto, deskripsi, harga, filter kategori (*Semua*, *Makanan*, *Minuman*), serta tautan pesan langsung via WhatsApp.
- **Galeri Foto**: Tata letak galeri foto sajian dan suasana ruang makan dengan fitur perbesar gambar (*lightbox modal* & navigasi papan ketik).
- **Lokasi**: Alamat lengkap, tautan petunjuk arah Google Maps, dan peta interaktif (`iframe`) dengan pilihan tampilan peta gelap/terang.
- **Kontak**: Tautan WhatsApp, Instagram, alamat, serta formulir pemesanan yang mengirim format pesan langsung ke WhatsApp.
- **Footer**: Ringkasan identitas merek dan jam operasional.

## Struktur Proyek

- `src/data/menu.ts` — Data profil restoran, daftar menu, daftar galeri, serta helper tautan WhatsApp.
- `src/components/Navbar.tsx` — Navigasi utama dan menu responsif mobile.
- `src/components/Home.tsx` — Bagian hero & banner pembuka.
- `src/components/TentangKami.tsx` — Cerita usaha, 3 keunggulan, dan jam buka.
- `src/components/Produk.tsx` — Daftar menu beserta filter kategori.
- `src/components/Galeri.tsx` — Galeri foto & modal perbesar gambar.
- `src/components/Lokasi.tsx` — Alamat & embed Google Maps.
- `src/components/Kontak.tsx` — Saluran kontak & formulir pesan ke WhatsApp.
- `src/components/Footer.tsx` — Bagian kaki halaman.

## Pengembangan & Build Lokal

```bash
npm install
npm run dev
npm run build
```

## Deploy ke Vercel

1. Unggah seluruh berkas proyek ini ke repositori GitHub.
2. Impor repositori melalui dasbor Vercel (*Framework Preset: Vite*).
3. Vercel akan menjalankan `npm run build` dan menyajikan direktori `dist`.
