import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import CollectionGrid from '@/components/CollectionGrid';

/**
 * Ana Sayfa - MODA Lüks Moda Kataloğu
 * Modern ve şık tasarım ile lüks moda deneyimi sunar
 * Hero section, koleksiyon grid'i ve diğer bölümleri içerir
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Sayfa başlığı - navigasyon menüsü */}
      <Header />
      
      {/* Ana içerik */}
      <main>
        {/* Hero bölümü - ana görsel ve başlık */}
        <HeroSection />
        
        {/* Yeni koleksiyonlar grid'i */}
        <CollectionGrid />
        
        {/* Özellikler bölümü */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
                Neden <span className="text-accent-rose">MODA</span>?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-accent-rose to-accent-gold mx-auto mb-6"></div>
            </div>
            
            {/* Özellikler grid'i */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Kalite */}
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg luxury-hover">
                <div className="w-16 h-16 bg-pastel-pink rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-accent-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Premium Kalite</h3>
                <p className="text-gray-600 leading-relaxed">
                  En kaliteli kumaşlar ve malzemeler kullanılarak üretilen ürünler.
                </p>
              </div>
              
              {/* Hızlı Teslimat */}
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg luxury-hover">
                <div className="w-16 h-16 bg-pastel-mint rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-accent-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Hızlı Teslimat</h3>
                <p className="text-gray-600 leading-relaxed">
                  Siparişleriniz 24 saat içinde kargoya verilir, 2-3 gün içinde elinizde.
                </p>
              </div>
              
              {/* Müşteri Memnuniyeti */}
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg luxury-hover">
                <div className="w-16 h-16 bg-pastel-lavender rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Müşteri Memnuniyeti</h3>
                <p className="text-gray-600 leading-relaxed">
                  %99 müşteri memnuniyeti oranı ile güvenilir alışveriş deneyimi.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Newsletter bölümü */}
        <section className="py-20 bg-gradient-to-br from-accent-rose/10 to-accent-gold/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Yenilikleri Kaçırma
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Yeni koleksiyonlar, özel indirimler ve moda trendleri hakkında ilk sen haberdar ol.
            </p>
            
            {/* Newsletter form */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 px-6 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent"
              />
              <button className="px-8 py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors duration-300 luxury-hover">
                Abone Ol
              </button>
            </div>
          </div>
        </section>
      </main>
      
      {/* Sayfa alt bilgisi */}
      <Footer />
    </div>
  );
}
