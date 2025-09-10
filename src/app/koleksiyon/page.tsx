'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { getCategoryImage, getRandomFashionImage } from '@/lib/unsplash';

/**
 * Koleksiyon Sayfası - MODA Lüks Moda Kataloğu
 * Kategori filtreleri, ürün grid'i ve hover efektleri
 * Responsive tasarım ve gelişmiş filtreleme özellikleri
 */

// Ürün tipi tanımı
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand: string;
  colors: string[];
  sizes: string[];
  isNew?: boolean;
  isSale?: boolean;
  rating: number;
  reviewCount: number;
}

// Filtre tipi tanımı
interface Filters {
  category: string;
  priceRange: [number, number];
  brand: string;
  color: string;
  size: string;
  sortBy: string;
}

export default function KoleksiyonPage() {
  // State yönetimi
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Filters>({
    category: 'all',
    priceRange: [0, 10000],
    brand: 'all',
    color: 'all',
    size: 'all',
    sortBy: 'newest'
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState<boolean>(false);

  // Mock ürün verileri
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Zarif Yaz Elbisesi',
      price: 899,
      originalPrice: 1299,
      image: getCategoryImage('dress', 'medium', 1),
      category: 'elbise',
      brand: 'MODA',
      colors: ['Beyaz', 'Pembe', 'Mavi'],
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      isSale: true,
      rating: 4.8,
      reviewCount: 124
    },
    {
      id: '2',
      name: 'Klasik Blazer Ceket',
      price: 1599,
      image: getCategoryImage('blazer', 'medium', 2),
      category: 'ceket',
      brand: 'MODA',
      colors: ['Siyah', 'Lacivert', 'Bej'],
      sizes: ['S', 'M', 'L', 'XL'],
      isNew: false,
      rating: 4.6,
      reviewCount: 89
    },
    {
      id: '3',
      name: 'Yüksek Bel Pantolon',
      price: 699,
      image: getCategoryImage('pants', 'medium', 3),
      category: 'pantolon',
      brand: 'MODA',
      colors: ['Siyah', 'Beyaz', 'Gri'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rating: 4.7,
      reviewCount: 156
    },
    {
      id: '4',
      name: 'Şık Bluz',
      price: 449,
      originalPrice: 599,
      image: getCategoryImage('blouse', 'medium', 4),
      category: 'bluz',
      brand: 'MODA',
      colors: ['Beyaz', 'Krem', 'Pudra'],
      sizes: ['S', 'M', 'L'],
      isSale: true,
      rating: 4.5,
      reviewCount: 67
    },
    {
      id: '5',
      name: 'Midi Etek',
      price: 559,
      image: getCategoryImage('skirt', 'medium', 5),
      category: 'etek',
      brand: 'MODA',
      colors: ['Siyah', 'Lacivert', 'Bordo'],
      sizes: ['XS', 'S', 'M', 'L'],
      isNew: true,
      rating: 4.9,
      reviewCount: 203
    },
    {
      id: '6',
      name: 'Triko Kazak',
      price: 799,
      image: getCategoryImage('sweater', 'medium', 6),
      category: 'kazak',
      brand: 'MODA',
      colors: ['Bej', 'Gri', 'Lacivert'],
      sizes: ['S', 'M', 'L', 'XL'],
      rating: 4.4,
      reviewCount: 92
    }
  ];

  // Kategoriler
  const categories = [
    { id: 'all', name: 'Tümü', count: mockProducts.length },
    { id: 'elbise', name: 'Elbiseler', count: mockProducts.filter(p => p.category === 'elbise').length },
    { id: 'ceket', name: 'Ceketler', count: mockProducts.filter(p => p.category === 'ceket').length },
    { id: 'pantolon', name: 'Pantolonlar', count: mockProducts.filter(p => p.category === 'pantolon').length },
    { id: 'bluz', name: 'Bluzlar', count: mockProducts.filter(p => p.category === 'bluz').length },
    { id: 'etek', name: 'Etekler', count: mockProducts.filter(p => p.category === 'etek').length },
    { id: 'kazak', name: 'Kazaklar', count: mockProducts.filter(p => p.category === 'kazak').length }
  ];

  // Markalar
  const brands = ['MODA', 'Premium', 'Luxury', 'Classic'];

  // Renkler
  const colors = ['Siyah', 'Beyaz', 'Gri', 'Lacivert', 'Bej', 'Pembe', 'Mavi', 'Bordo'];

  // Bedenler
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Sıralama seçenekleri
  const sortOptions = [
    { value: 'newest', label: 'En Yeni' },
    { value: 'price-low', label: 'Fiyat: Düşükten Yükseğe' },
    { value: 'price-high', label: 'Fiyat: Yüksekten Düşüğe' },
    { value: 'rating', label: 'En Çok Beğenilen' },
    { value: 'name', label: 'A-Z Sıralama' }
  ];

  // Ürünleri yükle
  useEffect(() => {
    setIsLoading(true);
    // Simüle edilmiş API çağrısı
    setTimeout(() => {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Filtreleme ve sıralama
  useEffect(() => {
    let filtered = [...products];

    // Kategori filtresi
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Fiyat aralığı filtresi
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Marka filtresi
    if (filters.brand !== 'all') {
      filtered = filtered.filter(product => product.brand === filters.brand);
    }

    // Renk filtresi
    if (filters.color !== 'all') {
      filtered = filtered.filter(product => product.colors.includes(filters.color));
    }

    // Beden filtresi
    if (filters.size !== 'all') {
      filtered = filtered.filter(product => product.sizes.includes(filters.size));
    }

    // Sıralama
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // En yeni (varsayılan)
        break;
    }

    setFilteredProducts(filtered);
  }, [products, filters]);

  // Filtre güncelleme
  const updateFilter = (key: keyof Filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Filtreleri temizle
  const clearFilters = () => {
    setFilters({
      category: 'all',
      priceRange: [0, 10000],
      brand: 'all',
      color: 'all',
      size: 'all',
      sortBy: 'newest'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-pastel-pink/10 py-16 overflow-hidden">
        {/* Dekoratif elementler */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent-rose/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent-gold/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Lüks <span className="text-accent-rose">Koleksiyonumuz</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-rose to-accent-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Zarafet ve şıklığın buluştuğu özel tasarımlarımızı keşfedin
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Filtreler</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-accent-rose hover:text-accent-gold transition-colors duration-300"
                >
                  Temizle
                </button>
              </div>

              {/* Kategori Filtresi */}
              <div className="mb-8">
                <h4 className="font-medium text-gray-900 mb-4">Kategori</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => updateFilter('category', category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors duration-300 flex items-center justify-between ${
                        filters.category === category.id
                          ? 'bg-accent-rose text-white'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className="text-sm opacity-75">({category.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fiyat Aralığı */}
              <div className="mb-8">
                <h4 className="font-medium text-gray-900 mb-4">Fiyat Aralığı</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={filters.priceRange[0]}
                      onChange={(e) => updateFilter('priceRange', [parseInt(e.target.value) || 0, filters.priceRange[1]])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent"
                      placeholder="Min"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      value={filters.priceRange[1]}
                      onChange={(e) => updateFilter('priceRange', [filters.priceRange[0], parseInt(e.target.value) || 10000])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent"
                      placeholder="Max"
                    />
                  </div>
                  <div className="text-sm text-gray-500">
                    {filters.priceRange[0]} ₺ - {filters.priceRange[1]} ₺
                  </div>
                </div>
              </div>

              {/* Marka Filtresi */}
              <div className="mb-8">
                <h4 className="font-medium text-gray-900 mb-4">Marka</h4>
                <select
                  value={filters.brand}
                  onChange={(e) => updateFilter('brand', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent"
                >
                  <option value="all">Tüm Markalar</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Renk Filtresi */}
              <div className="mb-8">
                <h4 className="font-medium text-gray-900 mb-4">Renk</h4>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => updateFilter('color', 'all')}
                    className={`aspect-square rounded-lg border-2 flex items-center justify-center text-xs ${
                      filters.color === 'all'
                        ? 'border-accent-rose bg-accent-rose text-white'
                        : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    Tümü
                  </button>
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => updateFilter('color', color)}
                      className={`aspect-square rounded-lg border-2 ${
                        filters.color === color
                          ? 'border-accent-rose'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color === 'Siyah' ? '#000' : color === 'Beyaz' ? '#fff' : color === 'Gri' ? '#6b7280' : color === 'Lacivert' ? '#1e3a8a' : color === 'Bej' ? '#d2b48c' : color === 'Pembe' ? '#ec4899' : color === 'Mavi' ? '#3b82f6' : '#dc2626' }}
                      title={color}
                    >
                      {filters.color === color && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Beden Filtresi */}
              <div className="mb-8">
                <h4 className="font-medium text-gray-900 mb-4">Beden</h4>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => updateFilter('size', 'all')}
                    className={`py-2 px-3 rounded-lg border transition-colors duration-300 ${
                      filters.size === 'all'
                        ? 'border-accent-rose bg-accent-rose text-white'
                        : 'border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    Tümü
                  </button>
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => updateFilter('size', size)}
                      className={`py-2 px-3 rounded-lg border transition-colors duration-300 ${
                        filters.size === size
                          ? 'border-accent-rose bg-accent-rose text-white'
                          : 'border-gray-300 text-gray-600 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                  </svg>
                  Filtreler
                </button>
                <p className="text-gray-600">
                  <span className="font-medium">{filteredProducts.length}</span> ürün bulundu
                </p>
              </div>

              <div className="flex items-center gap-4">
                {/* Sıralama */}
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilter('sortBy', e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* View Mode */}
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors duration-300 ${
                      viewMode === 'grid'
                        ? 'bg-accent-rose text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors duration-300 ${
                      viewMode === 'list'
                        ? 'bg-accent-rose text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-gray-200 aspect-[4/5] rounded-xl mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ürün bulunamadı</h3>
                <p className="text-gray-600 mb-6">Arama kriterlerinize uygun ürün bulunmamaktadır.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-accent-rose text-white rounded-lg hover:bg-accent-gold transition-colors duration-300"
                >
                  Filtreleri Temizle
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-6'
              }>
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/urun/${product.id}`}>
                    <div className={`group cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-white rounded-2xl shadow-lg overflow-hidden luxury-hover'
                        : 'bg-white rounded-2xl shadow-lg overflow-hidden flex gap-6 p-6 luxury-hover'
                    }`}>
                      {/* Product Image */}
                      <div className={viewMode === 'grid' ? 'relative aspect-[4/5] overflow-hidden' : 'relative w-48 aspect-[4/5] overflow-hidden rounded-xl flex-shrink-0'}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                          {product.isNew && (
                            <span className="px-2 py-1 bg-accent-rose text-white text-xs font-medium rounded-full">
                              Yeni
                            </span>
                          )}
                          {product.isSale && (
                            <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                              İndirim
                            </span>
                          )}
                        </div>

                        {/* Quick Actions */}
                        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-accent-rose hover:text-white transition-colors duration-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                          <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-accent-rose hover:text-white transition-colors duration-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className={viewMode === 'grid' ? 'p-6' : 'flex-1 flex flex-col justify-between'}>
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-gray-500">{product.brand}</span>
                            <div className="flex items-center gap-1">
                              <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              <span className="text-sm text-gray-600">{product.rating}</span>
                              <span className="text-sm text-gray-400">({product.reviewCount})</span>
                            </div>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-accent-rose transition-colors duration-300">
                            {product.name}
                          </h3>
                          
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-xl font-bold text-gray-900">
                              {product.price.toLocaleString('tr-TR')} ₺
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">
                                {product.originalPrice.toLocaleString('tr-TR')} ₺
                              </span>
                            )}
                          </div>
                          
                          {/* Colors */}
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-sm text-gray-600">Renkler:</span>
                            <div className="flex gap-1">
                              {product.colors.slice(0, 3).map((color, index) => (
                                <div
                                  key={index}
                                  className="w-4 h-4 rounded-full border border-gray-300"
                                  style={{ backgroundColor: color === 'Siyah' ? '#000' : color === 'Beyaz' ? '#fff' : color === 'Gri' ? '#6b7280' : color === 'Lacivert' ? '#1e3a8a' : color === 'Bej' ? '#d2b48c' : color === 'Pembe' ? '#ec4899' : color === 'Mavi' ? '#3b82f6' : '#dc2626' }}
                                  title={color}
                                ></div>
                              ))}
                              {product.colors.length > 3 && (
                                <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
                              )}
                            </div>
                          </div>
                          
                          {/* Sizes */}
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Bedenler:</span>
                            <div className="flex gap-1">
                              {product.sizes.slice(0, 4).map((size, index) => (
                                <span key={index} className="text-xs px-2 py-1 bg-gray-100 rounded">
                                  {size}
                                </span>
                              ))}
                              {product.sizes.length > 4 && (
                                <span className="text-xs text-gray-500">+{product.sizes.length - 4}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {viewMode === 'list' && (
                          <div className="mt-4">
                            <button className="w-full py-3 bg-accent-rose text-white rounded-lg hover:bg-accent-gold transition-colors duration-300">
                              Ürünü İncele
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                      page === 1
                        ? 'bg-accent-rose text-white'
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}