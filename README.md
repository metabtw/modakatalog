# MODA - Lüks Moda Kataloğu

![MODA Logo](https://via.placeholder.com/200x80/E91E63/FFFFFF?text=MODA)

## 📖 Proje Hakkında

MODA, modern ve şık tasarımıyla lüks moda deneyimi sunan bir e-ticaret platformudur. Next.js 15 ve TypeScript kullanılarak geliştirilmiş, responsive tasarım ve kullanıcı dostu arayüzü ile öne çıkan bir web uygulamasıdır.

### ✨ Özellikler

- 🎨 **Modern Tasarım**: Pastel renk paleti ve lüks görünüm
- 📱 **Responsive**: Tüm cihazlarda mükemmel görünüm
- ⚡ **Hızlı**: Next.js 15 ile optimize edilmiş performans
- 🔍 **Arama ve Filtreleme**: Gelişmiş ürün filtreleme sistemi
- 🛒 **E-ticaret**: Tam özellikli alışveriş deneyimi
- 👥 **Admin Paneli**: Ürün ve kullanıcı yönetimi
- 🌐 **SEO Optimized**: Arama motorları için optimize edilmiş

## 🚀 Teknolojiler

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Linting**: ESLint
- **Font**: Geist Font Family
- **Icons**: Heroicons
- **Images**: Unsplash API entegrasyonu

## 📁 Proje Yapısı

```
moda/
├── public/                 # Statik dosyalar
│   ├── file.svg
│   ├── globe.svg
│   └── ...
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── admin/         # Admin paneli
│   │   ├── hakkimizda/    # Hakkımızda sayfası
│   │   ├── iletisim/      # İletişim sayfası
│   │   ├── koleksiyon/    # Koleksiyon sayfası
│   │   ├── urun/          # Ürün detay sayfaları
│   │   ├── layout.tsx     # Ana layout
│   │   ├── page.tsx       # Ana sayfa
│   │   └── globals.css    # Global stiller
│   ├── components/        # Yeniden kullanılabilir bileşenler
│   │   ├── Header.tsx     # Navigasyon başlığı
│   │   ├── Footer.tsx     # Sayfa altbilgisi
│   │   ├── HeroSection.tsx # Ana hero bölümü
│   │   └── CollectionGrid.tsx # Koleksiyon grid'i
│   ├── data/              # Veri dosyaları
│   ├── lib/               # Yardımcı kütüphaneler
│   │   └── unsplash.ts    # Unsplash API entegrasyonu
│   └── types/             # TypeScript tip tanımları
├── tailwind.config.ts     # Tailwind yapılandırması
├── tsconfig.json          # TypeScript yapılandırması
└── package.json           # Proje bağımlılıkları
```

## 🛠️ Kurulum

### Gereksinimler

- Node.js 18+ 
- npm, yarn, pnpm veya bun

### Adımlar

1. **Projeyi klonlayın**
   ```bash
   git clone <repository-url>
   cd moda
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   # veya
   yarn install
   # veya
   pnpm install
   # veya
   bun install
   ```

3. **Geliştirme sunucusunu başlatın**
   ```bash
   npm run dev
   # veya
   yarn dev
   # veya
   pnpm dev
   # veya
   bun dev
   ```

4. **Tarayıcınızda açın**
   
   [http://localhost:3000](http://localhost:3000) adresine gidin

## 📄 Sayfalar

### 🏠 Ana Sayfa (`/`)
- Hero section ile öne çıkan koleksiyon
- Yeni koleksiyonlar grid'i
- Özellikler ve avantajlar bölümü
- Müşteri yorumları

### 👗 Koleksiyon (`/koleksiyon`)
- Tüm ürünlerin listelendiği sayfa
- Kategori, renk, fiyat filtreleri
- Arama fonksiyonu
- Sayfalama sistemi

### 📦 Ürün Detay (`/urun/[id]`)
- Ürün galeri ve detay bilgileri
- Beden ve renk seçenekleri
- Benzer ürünler önerileri
- Müşteri yorumları

### ℹ️ Hakkımızda (`/hakkimizda`)
- Şirket hikayesi ve değerleri
- Timeline ile kilometre taşları
- Ekip bilgileri
- Misyon ve vizyon

### 📞 İletişim (`/iletisim`)
- İletişim formu
- Şirket bilgileri
- Harita entegrasyonu
- Sosyal medya linkleri

### 🔧 Admin Paneli (`/admin`)
- Ürün yönetimi (CRUD)
- Kullanıcı yönetimi
- Sipariş takibi
- İstatistikler ve raporlar

## 🎨 Tasarım Sistemi

### Renk Paleti
- **Primary**: Rose (#E91E63)
- **Secondary**: Gold (#F59E0B)
- **Pastel**: Pink, Lavender, Mint
- **Neutral**: Gray tones

### Tipografi
- **Headings**: Serif font family
- **Body**: Sans-serif font family
- **Responsive**: Fluid typography

### Bileşenler
- Luxury hover effects
- Smooth transitions
- Modern card designs
- Interactive elements

## 🧪 Geliştirme

### Kod Kalitesi

```bash
# Linting kontrolü
npm run lint

# TypeScript kontrolü
npx tsc --noEmit
```

### Yeni Özellik Ekleme

1. `src/components/` dizininde yeni bileşen oluşturun
2. `src/app/` dizininde yeni sayfa ekleyin
3. Gerekli tip tanımlarını `src/types/` dizinine ekleyin
4. Styling için Tailwind CSS kullanın

## 📝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 🤝 Destek

Sorularınız için:
- 📧 Email: meta.bsn@gmail.com
- 🐛 Issues: GitHub Issues sayfasını kullanın
- 💬 Discussions: GitHub Discussions

## 🙏 Teşekkürler

- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - CSS framework
- [Unsplash](https://unsplash.com) - Ücretsiz fotoğraflar
- [Heroicons](https://heroicons.com) - SVG iconlar

---

**MODA** ile lüks moda deneyimini yaşayın! ✨
