'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * İletişim Sayfası - MODA Lüks Moda Kataloğu
 * İletişim formu, harita, iletişim bilgileri ve SSS
 * Responsive tasarım ve kullanıcı dostu deneyim
 */

// Form verisi tipi tanımı
interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  newsletter: boolean;
}

// SSS tipi tanımı
interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export default function IletisimPage() {
  // State yönetimi
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    newsletter: false
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [activeTab, setActiveTab] = useState<string>('contact');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  // SSS verileri
  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'Siparişim ne zaman kargoya verilir?',
      answer: 'Siparişleriniz genellikle 1-2 iş günü içinde kargoya verilir. Özel günlerde (kampanya dönemleri) bu süre 3-5 iş gününe kadar uzayabilir.'
    },
    {
      id: '2',
      question: 'Ücretsiz kargo limiti nedir?',
      answer: '500 TL ve üzeri alışverişlerinizde kargo ücretsizdir. 500 TL altındaki siparişlerde kargo ücreti 29,90 TL\'dir.'
    },
    {
      id: '3',
      question: 'İade ve değişim nasıl yapılır?',
      answer: 'Ürünlerinizi teslim aldığınız tarihten itibaren 30 gün içinde iade edebilirsiniz. Ürünlerin orijinal ambalajında ve kullanılmamış olması gerekmektedir.'
    },
    {
      id: '4',
      question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
      answer: 'Kredi kartı, banka kartı, havale/EFT ve kapıda ödeme seçeneklerini kabul ediyoruz. Tüm ödemeler SSL sertifikası ile güvence altındadır.'
    },
    {
      id: '5',
      question: 'Beden tablosu nasıl kullanılır?',
      answer: 'Her ürün sayfasında "Beden Tablosu" butonuna tıklayarak detaylı ölçü bilgilerine ulaşabilirsiniz. Şüpheniz varsa müşteri hizmetlerimizden destek alabilirsiniz.'
    },
    {
      id: '6',
      question: 'Uluslararası kargo yapıyor musunuz?',
      answer: 'Evet, seçili ülkelere uluslararası kargo hizmeti veriyoruz. Kargo ücretleri ve teslimat süreleri ülkeye göre değişiklik gösterir.'
    }
  ];

  // Form gönderme fonksiyonu
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simüle edilmiş API çağrısı
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Başarılı gönderim
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        newsletter: false
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Form input değişikliği
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-pastel-pink/10 py-20 overflow-hidden">
        {/* Dekoratif elementler */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-accent-rose/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent-gold/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
              Bizimle <span className="text-accent-rose">İletişime</span> Geçin
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-accent-rose to-accent-gold mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Sorularınız, önerileriniz veya destek talepleriniz için buradayız. 
              Size en iyi hizmeti sunmak için sabırsızlanıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'contact', name: 'İletişim Formu', icon: 'M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
              { id: 'info', name: 'İletişim Bilgileri', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
              { id: 'faq', name: 'Sık Sorulan Sorular', icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-accent-rose text-accent-rose'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                </svg>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* İletişim Formu */}
        {activeTab === 'contact' && (
          <div className="fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                    Mesaj <span className="text-accent-rose">Gönderin</span>
                  </h2>
                  <p className="text-gray-600">
                    Aşağıdaki formu doldurarak bize ulaşabilirsiniz. En kısa sürede size geri dönüş yapacağız.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Ad Soyad */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent transition-colors duration-300"
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>

                  {/* E-posta */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-posta Adresi *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent transition-colors duration-300"
                      placeholder="ornek@email.com"
                    />
                  </div>

                  {/* Telefon */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon Numarası
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent transition-colors duration-300"
                      placeholder="0555 123 45 67"
                    />
                  </div>

                  {/* Konu */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Konu *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent transition-colors duration-300"
                    >
                      <option value="">Konu seçiniz</option>
                      <option value="genel">Genel Bilgi</option>
                      <option value="siparis">Sipariş Durumu</option>
                      <option value="iade">İade/Değişim</option>
                      <option value="urun">Ürün Hakkında</option>
                      <option value="teknik">Teknik Destek</option>
                      <option value="oneri">Öneri/Şikayet</option>
                      <option value="isbirligi">İş Birliği</option>
                    </select>
                  </div>

                  {/* Mesaj */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Mesajınız *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-rose focus:border-transparent transition-colors duration-300 resize-none"
                      placeholder="Mesajınızı buraya yazın..."
                    ></textarea>
                  </div>

                  {/* Newsletter */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-accent-rose border-gray-300 rounded focus:ring-accent-rose focus:ring-2"
                    />
                    <label htmlFor="newsletter" className="ml-2 text-sm text-gray-600">
                      Kampanya ve yeniliklerden haberdar olmak istiyorum
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      isSubmitting
                        ? 'bg-gray-400 text-white cursor-not-allowed'
                        : 'bg-accent-rose text-white hover:bg-accent-gold luxury-hover'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Gönderiliyor...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Mesajı Gönder
                      </>
                    )}
                  </button>

                  {/* Status Messages */}
                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 text-green-800">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="font-medium">Mesajınız başarıyla gönderildi!</span>
                      </div>
                      <p className="text-green-700 text-sm mt-1">En kısa sürede size geri dönüş yapacağız.</p>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center gap-2 text-red-800">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="font-medium">Mesaj gönderilemedi!</span>
                      </div>
                      <p className="text-red-700 text-sm mt-1">Lütfen daha sonra tekrar deneyin veya telefon ile iletişime geçin.</p>
                    </div>
                  )}
                </form>
              </div>

              {/* İletişim Bilgileri Özeti */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                    Hızlı <span className="text-accent-rose">İletişim</span>
                  </h3>
                </div>

                <div className="space-y-6">
                  {/* Telefon */}
                  <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl luxury-hover">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent-rose rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Telefon</h4>
                      <p className="text-gray-600 mb-2">+90 212 555 0123</p>
                      <p className="text-sm text-gray-500">Pazartesi - Cuma: 09:00 - 18:00</p>
                    </div>
                  </div>

                  {/* E-posta */}
                  <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl luxury-hover">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent-rose rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">E-posta</h4>
                      <p className="text-gray-600 mb-2">info@moda.com.tr</p>
                      <p className="text-sm text-gray-500">24 saat içinde yanıt</p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl luxury-hover">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.109"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">WhatsApp</h4>
                      <p className="text-gray-600 mb-2">+90 555 123 45 67</p>
                      <p className="text-sm text-gray-500">Hızlı destek için</p>
                    </div>
                  </div>
                </div>

                {/* Çalışma Saatleri */}
                <div className="bg-gradient-to-br from-accent-rose to-accent-gold p-6 rounded-xl text-white">
                  <h4 className="font-semibold mb-4">Çalışma Saatlerimiz</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Pazartesi - Cuma</span>
                      <span>09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cumartesi</span>
                      <span>10:00 - 16:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pazar</span>
                      <span>Kapalı</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* İletişim Bilgileri */}
        {activeTab === 'info' && (
          <div className="space-y-16 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                İletişim <span className="text-accent-rose">Bilgilerimiz</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Size en yakın şekilde hizmet verebilmek için farklı iletişim kanallarımız bulunmaktadır.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Genel Merkez */}
              <div className="bg-white p-8 rounded-2xl shadow-lg luxury-hover text-center">
                <div className="w-16 h-16 bg-accent-rose rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Genel Merkez</h3>
                <div className="space-y-3 text-gray-600">
                  <p>Maslak Mahallesi<br />Büyükdere Caddesi No: 123<br />Sarıyer / İstanbul</p>
                  <p className="font-medium text-accent-rose">+90 212 555 0123</p>
                  <p>info@moda.com.tr</p>
                </div>
              </div>

              {/* Müşteri Hizmetleri */}
              <div className="bg-white p-8 rounded-2xl shadow-lg luxury-hover text-center">
                <div className="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Müşteri Hizmetleri</h3>
                <div className="space-y-3 text-gray-600">
                  <p>7/24 Destek Hattı</p>
                  <p className="font-medium text-accent-rose">+90 850 555 0123</p>
                  <p>destek@moda.com.tr</p>
                  <p className="text-sm">Ortalama yanıt süresi: 2 saat</p>
                </div>
              </div>

              {/* Sosyal Medya */}
              <div className="bg-white p-8 rounded-2xl shadow-lg luxury-hover text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-rose to-accent-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Sosyal Medya</h3>
                <div className="space-y-4">
                  <div className="flex justify-center gap-4">
                    <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors duration-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition-colors duration-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986s11.987-5.368 11.987-11.986C24.014 5.367 18.635.001 12.017.001zm4.624 7.512l-2.077 9.746c-.155.726-.568.905-1.152.562l-3.182-2.345-1.533 1.475c-.17.17-.312.312-.639.312l.228-3.244 5.889-5.323c.256-.228-.056-.353-.398-.125L8.777 12.979l-3.182-.994c-.692-.216-.705-.692.144-.994l12.418-4.785c.575-.216 1.078.138.889.994z"/>
                      </svg>
                    </a>
                    <a href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center text-white hover:bg-blue-900 transition-colors duration-300">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </div>
                  <p className="text-gray-600 text-sm">@modaturkiye</p>
                </div>
              </div>
            </div>

            {/* Harita Placeholder */}
            <div className="bg-gray-100 rounded-2xl overflow-hidden">
              <div className="aspect-[16/9] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-accent-rose/30 rounded-full mx-auto flex items-center justify-center">
                    <svg className="w-10 h-10 text-accent-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Konumumuz</h3>
                    <p className="text-gray-600">Maslak Mahallesi, Büyükdere Caddesi No: 123<br />Sarıyer / İstanbul</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sık Sorulan Sorular */}
        {activeTab === 'faq' && (
          <div className="space-y-12 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Sık Sorulan <span className="text-accent-rose">Sorular</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                En çok merak edilen konular hakkında hazırladığımız yanıtlar.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    <svg 
                      className={`w-5 h-5 text-accent-rose transform transition-transform duration-300 flex-shrink-0 ${
                        expandedFAQ === faq.id ? 'rotate-180' : ''
                      }`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${
                    expandedFAQ === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-6 pb-4">
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Daha fazla yardım */}
            <div className="text-center bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Aradığınız cevabı bulamadınız mı?
              </h3>
              <p className="text-gray-600 mb-6">
                Müşteri hizmetlerimiz size yardımcı olmaktan mutluluk duyar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setActiveTab('contact')}
                  className="px-6 py-3 bg-accent-rose text-white font-medium rounded-lg hover:bg-accent-gold transition-colors duration-300"
                >
                  İletişim Formu
                </button>
                <a
                  href="tel:+902125550123"
                  className="px-6 py-3 border border-accent-rose text-accent-rose font-medium rounded-lg hover:bg-accent-rose hover:text-white transition-colors duration-300"
                >
                  Hemen Ara
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}