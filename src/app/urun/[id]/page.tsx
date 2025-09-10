'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { getProductImages, getCategoryImage } from '@/lib/unsplash';

/**
 * Ürün Detay Sayfası - MODA Lüks Moda Ürün Detayları
 * Büyük galeri, ürün seçenekleri, detaylar ve benzer ürünler
 * Responsive tasarım ve gelişmiş kullanıcı deneyimi
 */

// Ürün tipi tanımı
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  colors: { name: string; code: string; image?: string }[];
  sizes: { name: string; available: boolean }[];
  description: string;
  features: string[];
  materials: string;
  careInstructions: string[];
  isNew?: boolean;
  isSale?: boolean;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  stock: number;
}

// Yorum tipi tanımı
interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export default function UrunDetayPage() {
  const params = useParams();
  const productId = params.id as string;
  
  // State yönetimi
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'reviews' | 'care'>('description');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [showFullDescription, setShowFullDescription] = useState<boolean>(false);

  // Mock ürün verisi
  const mockProduct: Product = {
    id: productId,
    name: 'Zarif Yaz Elbisesi',
    price: 899,
    originalPrice: 1299,
    images: getProductImages('dress', 5),
    category: 'elbise',
    brand: 'MODA',
    colors: [
      { name: 'Beyaz', code: '#ffffff' },
      { name: 'Pembe', code: '#ec4899' },
      { name: 'Mavi', code: '#3b82f6' },
      { name: 'Siyah', code: '#000000' }
    ],
    sizes: [
      { name: 'XS', available: true },
      { name: 'S', available: true },
      { name: 'M', available: true },
      { name: 'L', available: true },
      { name: 'XL', available: false }
    ],
    description: 'Bu zarif yaz elbisesi, modern kadının günlük şıklığını yansıtan özel bir tasarımdır. Yüksek kaliteli kumaşı ve mükemmel kesimiyle her ortamda göz kamaştırır. Rahat kalıbı sayesinde gün boyu konfor sağlarken, şık detaylarıyla özel davetlerde de tercih edilebilir.',
    features: [
      'Premium kalite kumaş',
      'Nefes alabilir yapı',
      'Kolay bakım',
      'Çok amaçlı kullanım',
      'Profesyonel kesim',
      'Dayanıklı dikişler'
    ],
    materials: '%95 Pamuk, %5 Elastan',
    careInstructions: [
      '30°C\'de yıkayın',
      'Ağartıcı kullanmayın',
      'Düşük ısıda ütüleyin',
      'Kuru temizleme yapılabilir',
      'Asarak kurutun'
    ],
    isNew: true,
    isSale: true,
    rating: 4.8,
    reviewCount: 124,
    reviews: [
      {
        id: '1',
        userName: 'Ayşe K.',
        rating: 5,
        comment: 'Harika bir elbise! Kalitesi çok iyi ve tam beklediğim gibi.',
        date: '2024-01-15',
        verified: true
      },
      {
        id: '2',
        userName: 'Zeynep M.',
        rating: 4,
        comment: 'Güzel bir ürün, sadece biraz büyük geldi.',
        date: '2024-01-10',
        verified: true
      },
      {
        id: '3',
        userName: 'Fatma S.',
        rating: 5,
        comment: 'Mükemmel kalite ve hızlı teslimat. Teşekkürler!',
        date: '2024-01-08',
        verified: false
      }
    ],
    stock: 15
  };

  // Mock benzer ürünler
  const mockRelatedProducts: Product[] = [
    {
      id: '2',
      name: 'Klasik Blazer Ceket',
      price: 1599,
      images: [getCategoryImage('jacket')],
      category: 'ceket',
      brand: 'MODA',
      colors: [{ name: 'Siyah', code: '#000000' }],
      sizes: [{ name: 'S', available: true }],
      description: '',
      features: [],
      materials: '',
      careInstructions: [],
      rating: 4.6,
      reviewCount: 89,
      reviews: [],
      stock: 10
    },
    {
      id: '3',
      name: 'Yüksek Bel Pantolon',
      price: 699,
      images: [getCategoryImage('pants')],
      category: 'pantolon',
      brand: 'MODA',
      colors: [{ name: 'Siyah', code: '#000000' }],
      sizes: [{ name: 'M', available: true }],
      description: '',
      features: [],
      materials: '',
      careInstructions: [],
      rating: 4.7,
      reviewCount: 156,
      reviews: [],
      stock: 8
    },
    {
      id: '4',
      name: 'Şık Bluz',
      price: 449,
      originalPrice: 599,
      images: [getCategoryImage('blouse')],
      category: 'bluz',
      brand: 'MODA',
      colors: [{ name: 'Beyaz', code: '#ffffff' }],
      sizes: [{ name: 'S', available: true }],
      description: '',
      features: [],
      materials: '',
      careInstructions: [],
      isSale: true,
      rating: 4.5,
      reviewCount: 67,
      reviews: [],
      stock: 12
    }
  ];

  // Ürün verilerini yükle
  useEffect(() => {
    setIsLoading(true);
    // Simüle edilmiş API çağrısı
    setTimeout(() => {
      setProduct(mockProduct);
      setRelatedProducts(mockRelatedProducts);
      setSelectedColor(mockProduct.colors[0]?.name || '');
      setSelectedSize(mockProduct.sizes.find(s => s.available)?.name || '');
      setIsLoading(false);
    }, 1000);
  }, [productId]);

  // Sepete ekle
  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert('Lütfen renk ve beden seçiniz.');
      return;
    }
    
    // Sepete ekleme işlemi burada yapılacak
    alert(`Ürün sepete eklendi!\nRenk: ${selectedColor}\nBeden: ${selectedSize}\nAdet: ${quantity}`);
  };

  // Favorilere ekle
  const handleAddToFavorites = () => {
    alert('Ürün favorilere eklendi!');
  };

  // Yıldız rating bileşeni
  const StarRating = ({ rating, size = 'w-4 h-4' }: { rating: number; size?: string }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`${size} ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-gray-200 aspect-[4/5] rounded-xl"></div>
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="bg-gray-200 aspect-square rounded-lg"></div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Ürün bulunamadı</h1>
          <p className="text-gray-600 mb-8">Aradığınız ürün mevcut değil veya kaldırılmış olabilir.</p>
          <Link href="/koleksiyon" className="px-6 py-3 bg-accent-rose text-white rounded-lg hover:bg-accent-gold transition-colors duration-300">
            Koleksiyona Dön
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-accent-rose transition-colors duration-300">Ana Sayfa</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link href="/koleksiyon" className="hover:text-accent-rose transition-colors duration-300">Koleksiyon</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden group">
              <img
                src={product.images[selectedImageIndex]}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 bg-accent-rose text-white text-sm font-medium rounded-full">
                    Yeni
                  </span>
                )}
                {product.isSale && (
                  <span className="px-3 py-1 bg-red-500 text-white text-sm font-medium rounded-full">
                    İndirim
                  </span>
                )}
              </div>

              {/* Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImageIndex(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setSelectedImageIndex(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors duration-300 ${
                      selectedImageIndex === index
                        ? 'border-accent-rose'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-500">{product.brand}</span>
                <div className="flex items-center gap-1">
                  <StarRating rating={product.rating} />
                  <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                  <span className="text-sm text-gray-400">({product.reviewCount} değerlendirme)</span>
                </div>
              </div>
              
              <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">
                  {product.price.toLocaleString('tr-TR')} ₺
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      {product.originalPrice.toLocaleString('tr-TR')} ₺
                    </span>
                    <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-medium rounded">
                      %{Math.round((1 - product.price / product.originalPrice) * 100)} İndirim
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className={`text-gray-600 leading-relaxed ${
                showFullDescription ? '' : 'line-clamp-3'
              }`}>
                {product.description}
              </p>
              {product.description.length > 150 && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-accent-rose hover:text-accent-gold transition-colors duration-300 text-sm font-medium mt-2"
                >
                  {showFullDescription ? 'Daha Az Göster' : 'Devamını Oku'}
                </button>
              )}
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Renk: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-12 h-12 rounded-full border-4 transition-colors duration-300 ${
                      selectedColor === color.name
                        ? 'border-accent-rose'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color.code }}
                    title={color.name}
                  >
                    {selectedColor === color.name && (
                      <svg className="w-6 h-6 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Beden: {selectedSize}</h3>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.name}
                    onClick={() => size.available && setSelectedSize(size.name)}
                    disabled={!size.available}
                    className={`py-3 px-4 rounded-lg border transition-colors duration-300 ${
                      !size.available
                        ? 'border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50'
                        : selectedSize === size.name
                        ? 'border-accent-rose bg-accent-rose text-white'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {size.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Adet</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="px-4 py-2 hover:bg-gray-50 transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    className="px-4 py-2 hover:bg-gray-50 transition-colors duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                <span className="text-sm text-gray-500">Stokta {product.stock} adet</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-accent-rose text-white rounded-lg hover:bg-accent-gold transition-colors duration-300 font-semibold text-lg"
              >
                Sepete Ekle
              </button>
              
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleAddToFavorites}
                  className="py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Favorilere Ekle
                </button>
                
                <button className="py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  Paylaş
                </button>
              </div>
            </div>

            {/* Product Features */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Ücretsiz Kargo</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Hızlı Teslimat</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>30 Gün İade</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Güvenli Ödeme</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex gap-8">
              {[
                { id: 'description', label: 'Açıklama' },
                { id: 'features', label: 'Özellikler' },
                { id: 'reviews', label: `Yorumlar (${product.reviewCount})` },
                { id: 'care', label: 'Bakım Talimatları' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-2 border-b-2 font-medium transition-colors duration-300 ${
                    activeTab === tab.id
                      ? 'border-accent-rose text-accent-rose'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Malzeme:</h4>
                  <p className="text-gray-600">{product.materials}</p>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Ürün Özellikleri</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-accent-rose flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-semibold text-gray-900">Müşteri Yorumları</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <StarRating rating={product.rating} size="w-5 h-5" />
                      <span className="text-lg font-semibold">{product.rating}</span>
                      <span className="text-gray-500">({product.reviewCount} değerlendirme)</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {product.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-accent-rose rounded-full flex items-center justify-center text-white font-semibold">
                            {review.userName.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900">{review.userName}</span>
                              {review.verified && (
                                <span className="px-2 py-1 bg-green-100 text-green-600 text-xs rounded-full">Doğrulanmış</span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <StarRating rating={review.rating} />
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                    Daha Fazla Yorum Göster
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'care' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Bakım Talimatları</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Yıkama Talimatları</h4>
                    <div className="space-y-3">
                      {product.careInstructions.map((instruction, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-700">{instruction}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Önemli Notlar</h4>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        <div>
                          <p className="text-sm text-yellow-800 font-medium mb-1">Dikkat!</p>
                          <p className="text-sm text-yellow-700">İlk yıkamada renk akması olabilir. Benzer renklerle yıkayın.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-serif font-bold text-gray-900">Benzer Ürünler</h2>
              <Link href="/koleksiyon" className="text-accent-rose hover:text-accent-gold transition-colors duration-300 font-medium">
                Tümünü Gör
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/urun/${relatedProduct.id}`}>
                  <div className="group cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden luxury-hover">
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={relatedProduct.images[0]}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {relatedProduct.isSale && (
                        <span className="absolute top-4 left-4 px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                          İndirim
                        </span>
                      )}
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-gray-500">{relatedProduct.brand}</span>
                        <div className="flex items-center gap-1">
                          <StarRating rating={relatedProduct.rating} />
                          <span className="text-sm text-gray-600">{relatedProduct.rating}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-accent-rose transition-colors duration-300">
                        {relatedProduct.name}
                      </h3>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-900">
                          {relatedProduct.price.toLocaleString('tr-TR')} ₺
                        </span>
                        {relatedProduct.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            {relatedProduct.originalPrice.toLocaleString('tr-TR')} ₺
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}