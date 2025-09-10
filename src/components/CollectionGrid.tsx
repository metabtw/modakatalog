'use client';

import Link from 'next/link';
import { useState } from 'react';

/**
 * Collection Grid Component - Ana sayfada yeni koleksiyon grid'i
 * Hover efektleri ve lüks tasarım ile ürün kategorilerini gösterir
 * Her kategori için özel hover animasyonları ve görsel efektler
 */

// Koleksiyon kategorileri için tip tanımı
interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  itemCount: number;
  href: string;
  color: string;
  gradient: string;
}

export default function CollectionGrid() {
  // Hover durumu için state
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Koleksiyon kategorileri - gerçek projede bu veriler API'den gelecek
  const collections: CollectionItem[] = [
    {
      id: '1',
      title: 'Kadın',
      subtitle: 'Koleksiyonu',
      description: 'Zarif ve modern tasarımlar',
      itemCount: 156,
      href: '/koleksiyon/kadin',
      color: 'pastel-pink',
      gradient: 'from-pink-100 to-rose-100'
    },
    {
      id: '2',
      title: 'Erkek',
      subtitle: 'Koleksiyonu',
      description: 'Şık ve güçlü duruş',
      itemCount: 98,
      href: '/koleksiyon/erkek',
      color: 'pastel-blue',
      gradient: 'from-blue-100 to-indigo-100'
    },
    {
      id: '3',
      title: 'Aksesuar',
      subtitle: 'Koleksiyonu',
      description: 'Tamamlayıcı detaylar',
      itemCount: 67,
      href: '/koleksiyon/aksesuar',
      color: 'pastel-mint',
      gradient: 'from-emerald-100 to-teal-100'
    },
    {
      id: '4',
      title: 'Ayakkabı',
      subtitle: 'Koleksiyonu',
      description: 'Konfor ve stil bir arada',
      itemCount: 89,
      href: '/koleksiyon/ayakkabi',
      color: 'pastel-lavender',
      gradient: 'from-purple-100 to-violet-100'
    },
    {
      id: '5',
      title: 'Çanta',
      subtitle: 'Koleksiyonu',
      description: 'Lüks ve fonksiyonellik',
      itemCount: 45,
      href: '/koleksiyon/canta',
      color: 'pastel-peach',
      gradient: 'from-orange-100 to-amber-100'
    },
    {
      id: '6',
      title: 'Özel',
      subtitle: 'Koleksiyon',
      description: 'Sınırlı sayıda parçalar',
      itemCount: 23,
      href: '/koleksiyon/ozel',
      color: 'accent-rose',
      gradient: 'from-rose-200 to-pink-200'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bölüm başlığı */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Yeni <span className="text-accent-rose">Koleksiyonlar</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-rose to-accent-gold mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Her mevsim için özenle seçilmiş, modern ve zamansız parçalardan oluşan koleksiyonlarımızı keşfedin.
          </p>
        </div>

        {/* Koleksiyon grid'i */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group block"
              onMouseEnter={() => setHoveredItem(collection.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br shadow-lg hover:shadow-2xl transition-all duration-500 luxury-hover">
                {/* Arka plan gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} opacity-80`}></div>
                
                {/* Hover overlay efekti */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* İçerik */}
                <div className="relative p-8 h-80 flex flex-col justify-between">
                  {/* Üst kısım - Başlık ve açıklama */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-serif font-bold text-gray-900 group-hover:text-accent-rose transition-colors duration-300">
                        {collection.title}
                      </h3>
                      <p className="text-lg font-medium text-gray-700">
                        {collection.subtitle}
                      </p>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {collection.description}
                    </p>
                  </div>

                  {/* Alt kısım - İstatistik ve ok */}
                  <div className="flex items-end justify-between">
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-gray-900">
                        {collection.itemCount}
                      </div>
                      <div className="text-sm text-gray-600">
                        Ürün
                      </div>
                    </div>

                    {/* Ok ikonu */}
                    <div className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center group-hover:bg-accent-rose group-hover:text-white transition-all duration-300">
                      <svg 
                        className={`w-6 h-6 transform transition-transform duration-300 ${
                          hoveredItem === collection.id ? 'translate-x-1' : ''
                        }`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Dekoratif elementler */}
                  <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full blur-xl"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
                </div>

                {/* Hover border efekti */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent-rose/30 rounded-2xl transition-colors duration-300"></div>
              </div>
            </Link>
          ))}
        </div>

        {/* Tüm koleksiyonları görüntüle butonu */}
        <div className="text-center mt-16">
          <Link
            href="/koleksiyon"
            className="inline-flex items-center px-8 py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all duration-300 luxury-hover group"
          >
            Tüm Koleksiyonları Görüntüle
            <svg 
              className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}