# YukRame.in Blog

Platform blog untuk tips dan strategi webinar yang efektif, live shopping, dan teknologi marketing.

## 📖 Tentang Project

Blog ini dibangun menggunakan [VitePress](https://vitepress.dev/) dengan integrasi TailwindCSS untuk styling modern. Blog ini menyediakan konten edukatif tentang:

- **Webinar Marketing** - Tips meningkatkan peserta webinar dan strategi referral
- **Live Shopping** - Tren dan strategi jualan online di Indonesia
- **Teknologi & Tools** - Review dan cara menggunakan tools marketing
- **Lead Generation** - Strategi mengumpulkan dan memanfaatkan data peserta

## 🚀 Fitur

- Static Site Generator dengan VitePress
- Modern styling dengan TailwindCSS v4
- Optimasi gambar dengan konversi ke WebP
- Sidebar navigasi yang terorganisir
- Responsive design

## 📦 Instalasi

```bash
# Install dependencies
npm install
```

## 🛠️ Penggunaan Scripts

### convert-images.js

Script ini digunakan untuk mengkonversi semua gambar dalam folder `public/` ke format WebP untuk optimasi performa.

**Format yang didukung:**
- JPG/JPEG
- PNG
- GIF
- BMP
- TIFF
- WebP

**Cara penggunaan:**

```bash
# Jalankan script konversi gambar
npm run convert-images
```

Script akan:
1. Mencari semua gambar di folder `public/` dan subfolder-nya
2. Mengkonversi setiap gambar ke format WebP dengan kualitas 80%
3. Menyimpan hasil konversi di lokasi yang sama dengan nama file yang sama (ekstensi .webp)

**Contoh output:**
```
🔍 Finding images in public/...
Found 5 image(s). Converting to WebP...
✓ Converted: public/image.jpg → public/image.webp
✓ Converted: public/photos/banner.png → public/photos/banner.webp
✅ Conversion complete!
```

## 🏃 Development

```bash
# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## 📁 Struktur Project

```
blog.yukrame.in/
├── .vitepress/           # Konfigurasi VitePress
│   ├── config.mts       # Site configuration
│   └── theme/           # Custom theme components
├── posts/               # Blog posts dalam format markdown
├── scripts/             # Utility scripts
│   └── convert-images.js # Script konversi gambar ke WebP
├── public/              # Aset statis (gambar, dll)
├── index.md             # Halaman depan
├── package.json         # Dependencies dan scripts
└── README.md            # Dokumentasi project
```

## 🎨 Tech Stack

- **VitePress** - Static Site Generator
- **TailwindCSS v4** - CSS Framework
- **Sharp** - Image processing library

## 📝 Menambah Post Baru

1. Buat file markdown baru di folder `posts/`
2. Tambahkan entry ke sidebar di `.vitepress/config.mts`
3. Tulis konten dalam format markdown

## 🤝 Kontribusi

Contributions are welcome! Silakan buat pull request untuk perbaikan atau penambahan konten.

## 📄 Lisensi

MIT License
