# MettoGeh ⛅

**Cinematic Weather — Dikembangkan oleh [codinggeh.com](https://codinggeh.com)**

Sebuah aplikasi web cuaca sinematik yang dibangun dengan **SvelteKit** dan **Open-Meteo API** (tanpa memerlukan kunci API). Fitur meliputi latar belakang dinamis yang bereaksi terhadap cuaca, widget bento glassmorphism, dan animasi perubahan angka yang halus.

## Demo Langsung

🌐 [mettogeh.codinggeh.com](https://mettogeh.codinggeh.com)

## Teknologi Utama

- **Framework:** SvelteKit + TypeScript (100% strict)
- **Styling:** Tailwind CSS v4 dengan variabel CSS
- **Animasi:** GSAP + Svelte tweened stores
- **API Cuaca:** [Open-Meteo](https://open-meteo.com) (tanpa kunci, gratis)
- **Hosting:** Netlify
- **Adapter:** @sveltejs/adapter-netlify

## Fitur

- 🌦️ **Latar Belakang Cuaca Dinamis** — Latar belakang gradien, partikel hujan/salju, dan efek atmosfer yang bereaksi terhadap data cuaca langsung.
- 🔢 **Animasi Angka Halus** — Temperatur dan statistik beranimasi dengan transisi seperti mesin slot melalui tweened stores.
- 🧊 **Glassmorphism Ekstrem** — Widget bento yang mengapung dengan `backdrop-blur-3xl` untuk estetika premium ala iOS.
- 🎬 **Animasi GSAP Stagger** — Widget muncul dari bawah dengan waktu bertahap saat dimuat dan saat berpindah kota.
- 🔍 **Pencarian Kota** — Pencarian geocoding real-time dengan pelengkapan otomatis melalui Open-Meteo Geocoding API.
- 📊 **Prakiraan 7 Hari + Per Jam** — Data cuaca komprehensif dengan grafik suhu, presipitasi, indeks UV, dan kompas angin.
- 🏆 **Optimasi SEO** — Skema JSON-LD, tag meta dinamis, Open Graph, dan kartu Twitter.

## Memulai

```bash
npm install
npm run dev
```

Tidak memerlukan file `.env` — Open-Meteo API tidak memerlukan autentikasi.

## Build

```bash
npm run build
npm run preview
```

## Skrip

| Perintah          | Deskripsi                    |
| ----------------- | ---------------------------- |
| `npm run dev`     | Mulai server pengembangan    |
| `npm run build`   | Build untuk produksi         |
| `npm run preview` | Pratinjau build produksi     |
| `npm run check`   | Cek tipe dengan svelte-check |
| `npm run lint`    | Lint dengan ESLint           |
| `npm run format`  | Format dengan Prettier       |

## Penafian

Ini adalah proyek portofolio non-komersial. Data cuaca disediakan oleh [Open-Meteo API](https://open-meteo.com) dan tidak boleh digunakan untuk keputusan cuaca kritis. Lihat halaman [Penafian (Disclaimer)](https://mettogeh.codinggeh.com/disclaimer) untuk detail lengkap.

## Pengembang

Dibuat oleh **[codinggeh.com](https://codinggeh.com)**

- [GitHub](https://github.com/codinggeh/metto-geh)

---

Lisensi MIT
