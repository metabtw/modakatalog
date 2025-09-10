'use client';

import Link from 'next/link';
import { useState } from 'react';

/**
 * Header Component - Ana navigasyon menüsü
 * Lüks ve minimalist tasarım ile moda kataloğu için özel tasarlanmış
 * Responsive menü ve hover animasyonları içerir
 */
export default function Header() {
  // Mobil menü açık/kapalı durumu için state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navigasyon menü öğeleri
  const navigationItems = [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/koleksiyon', label: 'Koleksiyon' },
    { href: '/hakkimizda', label: 'Hakkımızda' },
    { href: '/iletisim', label: 'İletişim' },
    { href: '/admin', label: 'Admin' },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl font-serif font-bold text-gray-900 hover:text-accent-rose transition-colors duration-300"
          >
            MODA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-accent-rose font-medium transition-all duration-300 relative group"
              >
                {item.label}
                {/* Hover altı çizgi animasyonu */}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-rose transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-accent-rose hover:bg-gray-50 transition-colors duration-300"
            aria-label="Menüyü aç/kapat"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                // X ikonu (menü açık)
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                // Hamburger ikonu (menü kapalı)
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-accent-rose font-medium py-2 px-3 rounded-md hover:bg-gray-50 transition-all duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}