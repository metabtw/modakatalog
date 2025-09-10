'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getCategoryImage } from '@/lib/unsplash';

/**
 * Hero Section Component - Ana sayfa hero bölümü
 * Lüks moda kataloğu için etkileyici görsel ve animasyonlar
 * Model görseli, başlık ve CTA butonları içerir
 */
export default function HeroSection() {
  // Fade-in animasyonu için state
  const [isVisible, setIsVisible] = useState(false);

  // Component mount olduğunda animasyonu başlat
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Hero içeriği
  const heroContent = {
    title: "Lüks Moda",
    subtitle: "Koleksiyonu",
    description: "Modern tasarımların zamansız zarafet ile buluştuğu nokta. Yeni sezon koleksiyonumuzla stilinizi keşfedin.",
    primaryCTA: {
      text: "Koleksiyonu Keşfet",
      href: "/koleksiyon"
    },
    secondaryCTA: {
      text: "Lookbook",
      href: "#lookbook"
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Arka plan resmi */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Moda arka plan - Giysi askısı"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/85"></div>
      </div>
      
      {/* Arka plan dekoratif elementler */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pastel-pink rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pastel-lavender rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-pastel-mint rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Sol taraf - Metin içeriği */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Ana başlık */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 leading-tight">
                <span className="block">{heroContent.title}</span>
                <span className="block text-accent-rose">{heroContent.subtitle}</span>
              </h1>
              
              {/* Alt başlık çizgisi */}
              <div className="w-24 h-1 bg-gradient-to-r from-accent-rose to-accent-gold"></div>
            </div>

            {/* Açıklama metni */}
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
              {heroContent.description}
            </p>

            {/* CTA Butonları */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Ana CTA butonu */}
              <Link
                href={heroContent.primaryCTA.href}
                className="group inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all duration-300 luxury-hover"
              >
                {heroContent.primaryCTA.text}
                <svg 
                  className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              {/* İkincil CTA butonu */}
              <Link
                href={heroContent.secondaryCTA.href}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:border-accent-rose hover:text-accent-rose transition-all duration-300 luxury-hover"
              >
                {heroContent.secondaryCTA.text}
              </Link>
            </div>

            {/* İstatistikler */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Ürün</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Marka</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">10K+</div>
                <div className="text-sm text-gray-600">Müşteri</div>
              </div>
            </div>
          </div>

          {/* Sağ taraf - Hero görseli */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Ana görsel container */}
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              {/* Arka plan dekoratif şekil */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-rose/20 to-accent-gold/20 rounded-3xl transform rotate-6"></div>
              
              {/* Hero model görseli */}
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={getCategoryImage('fashion', 'large', 1)}
                  alt="Lüks moda koleksiyonu"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

            </div>

            {/* Dekoratif elementler */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-pastel-peach rounded-full opacity-60 blur-sm"></div>
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-pastel-blue rounded-full opacity-60 blur-sm"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}