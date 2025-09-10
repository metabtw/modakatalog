/**
 * Unsplash API Utility
 * Moda ve fashion görselleri için Unsplash API entegrasyonu
 */

// Unsplash API konfigürasyonu
const UNSPLASH_ACCESS_KEY = process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || 'demo';
const UNSPLASH_BASE_URL = 'https://api.unsplash.com';

// Görsel kategorileri
export const IMAGE_CATEGORIES = {
  fashion: 'fashion',
  model: 'model',
  clothing: 'clothing',
  dress: 'dress',
  jacket: 'jacket',
  pants: 'pants',
  blouse: 'blouse',
  accessories: 'accessories',
  luxury: 'luxury fashion',
  portrait: 'portrait',
  team: 'business portrait',
  office: 'office'
} as const;

// Görsel boyutları
export const IMAGE_SIZES = {
  thumbnail: { width: 200, height: 250 },
  small: { width: 400, height: 500 },
  medium: { width: 600, height: 800 },
  large: { width: 800, height: 1000 },
  hero: { width: 1200, height: 800 },
  square: { width: 400, height: 400 }
} as const;

// Unsplash görsel URL'si oluştur
export function getUnsplashImageUrl(
  query: string,
  size: keyof typeof IMAGE_SIZES = 'medium',
  index: number = 0
): string {
  const { width, height } = IMAGE_SIZES[size];
  
  // Demo mode için placeholder kullan
  if (UNSPLASH_ACCESS_KEY === 'demo') {
    return `https://picsum.photos/${width}/${height}?random=${query}-${index}`;
  }
  
  // Unsplash Source API kullan (daha basit)
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(query)}&sig=${index}`;
}

// Koleksiyon için özel görsel URL'leri
export function getCollectionImages() {
  return {
    dress: getUnsplashImageUrl(IMAGE_CATEGORIES.dress, 'medium', 1),
    jacket: getUnsplashImageUrl(IMAGE_CATEGORIES.jacket, 'medium', 2),
    pants: getUnsplashImageUrl(IMAGE_CATEGORIES.pants, 'medium', 3),
    blouse: getUnsplashImageUrl(IMAGE_CATEGORIES.blouse, 'medium', 4),
    accessories: getUnsplashImageUrl(IMAGE_CATEGORIES.accessories, 'medium', 5)
  };
}

// Ürün detay sayfası için görsel galerisi
export function getProductImages(category: string, count: number = 5): string[] {
  const images: string[] = [];
  const query = IMAGE_CATEGORIES[category as keyof typeof IMAGE_CATEGORIES] || IMAGE_CATEGORIES.fashion;
  
  for (let i = 0; i < count; i++) {
    images.push(getUnsplashImageUrl(query, 'medium', i + 1));
  }
  
  return images;
}

// Hero section için görsel
export function getHeroImage(): string {
  return getUnsplashImageUrl(IMAGE_CATEGORIES.model, 'hero', 1);
}

// Ekip üyeleri için görsel
export function getTeamMemberImage(index: number): string {
  return getUnsplashImageUrl(IMAGE_CATEGORIES.team, 'square', index);
}

// Rastgele moda görseli
export function getRandomFashionImage(size: keyof typeof IMAGE_SIZES = 'medium'): string {
  const randomIndex = Math.floor(Math.random() * 100) + 1;
  return getUnsplashImageUrl(IMAGE_CATEGORIES.fashion, size, randomIndex);
}

// Kategori bazlı görsel
export function getCategoryImage(category: string, size: keyof typeof IMAGE_SIZES = 'medium', index: number = 1): string {
  const query = IMAGE_CATEGORIES[category as keyof typeof IMAGE_CATEGORIES] || IMAGE_CATEGORIES.fashion;
  return getUnsplashImageUrl(query, size, index);
}

// Admin paneli için placeholder görseller
export function getAdminPlaceholderImage(type: 'product' | 'user' | 'chart' = 'product', index: number = 1): string {
  const queries = {
    product: IMAGE_CATEGORIES.fashion,
    user: IMAGE_CATEGORIES.portrait,
    chart: 'analytics'
  };
  
  return getUnsplashImageUrl(queries[type], 'small', index);
}

// Görsel yükleme durumu için placeholder
export function getPlaceholderImage(width: number = 400, height: number = 500): string {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" fill="#9ca3af" text-anchor="middle" dy=".3em">
        Yükleniyor...
      </text>
    </svg>
  `)}`;
}

// Görsel optimizasyonu için Next.js Image loader
export function unsplashLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.includes('unsplash.com') || src.includes('picsum.photos')) {
    // URL'de zaten boyut varsa, sadece kaliteyi ekle
    const url = new URL(src);
    if (quality) {
      url.searchParams.set('q', quality.toString());
    }
    return url.toString();
  }
  return src;
}

// Görsel cache key oluştur
export function getImageCacheKey(query: string, size: string, index: number): string {
  return `unsplash-${query}-${size}-${index}`;
}

// Görsel preload fonksiyonu
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

// Birden fazla görseli preload et
export async function preloadImages(urls: string[]): Promise<void> {
  try {
    await Promise.all(urls.map(url => preloadImage(url)));
  } catch (error) {
    console.warn('Some images failed to preload:', error);
  }
}

// Responsive görsel boyutları
export function getResponsiveImageSizes(breakpoints: { sm?: number; md?: number; lg?: number; xl?: number } = {}) {
  const defaultBreakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    ...breakpoints
  };
  
  return `(max-width: ${defaultBreakpoints.sm}px) 100vw, (max-width: ${defaultBreakpoints.md}px) 50vw, (max-width: ${defaultBreakpoints.lg}px) 33vw, 25vw`;
}

export default {
  getUnsplashImageUrl,
  getCollectionImages,
  getProductImages,
  getHeroImage,
  getTeamMemberImage,
  getRandomFashionImage,
  getCategoryImage,
  getAdminPlaceholderImage,
  getPlaceholderImage,
  unsplashLoader,
  preloadImages,
  getResponsiveImageSizes,
  IMAGE_CATEGORIES,
  IMAGE_SIZES
};