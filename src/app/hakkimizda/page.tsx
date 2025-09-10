'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { getCategoryImage } from '@/lib/unsplash';

/**
 * Hakkımızda Sayfası - MODA Lüks Moda Kataloğu
 * Şirket hikayesi, değerler, ekip ve vizyonumuz
 * Responsive tasarım ve etkileyici görsel deneyim
 */

// Ekip üyesi tipi tanımı
interface TeamMember {
  id: string;
  name: string;
  position: string;
  description: string;
  image: string;
  social: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
}

// Değer tipi tanımı
interface Value {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export default function HakkimizdaPage() {
  // State yönetimi
  const [activeSection, setActiveSection] = useState<string>('story');
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);

  // Şirket değerleri
  const values: Value[] = [
    {
      id: '1',
      title: 'Kalite',
      description: 'Her ürünümüzde en yüksek kalite standartlarını koruyoruz. Premium malzemeler ve titiz işçilik bizim önceliğimizdir.',
      icon: 'quality'
    },
    {
      id: '2',
      title: 'Sürdürülebilirlik',
      description: 'Çevreye saygılı üretim süreçleri ve sürdürülebilir moda anlayışıyla geleceğe yatırım yapıyoruz.',
      icon: 'sustainability'
    },
    {
      id: '3',
      title: 'İnovasyon',
      description: 'Moda dünyasındaki en son trendleri takip ederek, yenilikçi tasarımlar ve teknolojiler geliştiriyoruz.',
      icon: 'innovation'
    },
    {
      id: '4',
      title: 'Müşteri Memnuniyeti',
      description: 'Müşterilerimizin memnuniyeti bizim en büyük başarımızdır. Her deneyimi özel kılmak için çalışıyoruz.',
      icon: 'customer'
    }
  ];

  // Ekip üyeleri
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Ayşe Demir',
      position: 'Kurucu & CEO',
      description: 'Moda endüstrisinde 15 yıllık deneyime sahip. Lüks moda markalarında çalıştıktan sonra kendi vizyonunu hayata geçirdi.',
      image: getCategoryImage('portrait', 'medium', 1),
      social: {
        linkedin: '#',
        instagram: '#'
      }
    },
    {
      id: '2',
      name: 'Mehmet Kaya',
      position: 'Tasarım Direktörü',
      description: 'Yaratıcı vizyonu ve estetik anlayışıyla koleksiyonlarımızın ruhunu oluşturuyor. Milano ve Paris\'te eğitim aldı.',
      image: getCategoryImage('portrait', 'medium', 2),
      social: {
        instagram: '#',
        twitter: '#'
      }
    },
    {
      id: '3',
      name: 'Zeynep Özkan',
      position: 'Üretim Müdürü',
      description: 'Kalite kontrol ve üretim süreçlerinin uzmanı. Her ürünün mükemmel standartlarda üretilmesini sağlıyor.',
      image: getCategoryImage('portrait', 'medium', 3),
      social: {
        linkedin: '#'
      }
    },
    {
      id: '4',
      name: 'Can Yılmaz',
      position: 'Pazarlama Direktörü',
      description: 'Dijital pazarlama ve marka iletişimi konularında uzman. Markanın sesini doğru kanallarla duyuruyor.',
      image: getCategoryImage('portrait', 'medium', 4),
      social: {
        linkedin: '#',
        instagram: '#',
        twitter: '#'
      }
    }
  ];

  // İkon bileşeni
  const IconComponent = ({ type, className }: { type: string; className?: string }) => {
    const iconClass = `w-8 h-8 ${className || ''}`;
    
    switch (type) {
      case 'quality':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'sustainability':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        );
      case 'innovation':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
      case 'customer':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      default:
        return null;
    }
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
              Bizim <span className="text-accent-rose">Hikayemiz</span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-accent-rose to-accent-gold mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              2010 yılından bu yana lüks moda dünyasında öncü olan MODA, 
              kalite, şıklık ve sürdürülebilirlik değerlerini bir araya getiriyor.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'story', name: 'Hikayemiz', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
              { id: 'values', name: 'Değerlerimiz', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
              { id: 'team', name: 'Ekibimiz', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
              { id: 'vision', name: 'Vizyonumuz', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-300 whitespace-nowrap ${
                  activeSection === tab.id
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
        {/* Hikayemiz */}
        {activeSection === 'story' && (
          <div className="space-y-16 fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-gray-900">
                  Bir Rüyanın <span className="text-accent-rose">Gerçekleşmesi</span>
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  MODA'nın hikayesi, 2010 yılında genç bir tasarımcının hayaliyle başladı. 
                  Ayşe Demir, Milano'da aldığı eğitimin ardından Türkiye'ye döndüğünde, 
                  lüks moda dünyasında eksik olan bir boşluğu fark etti.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Kaliteli, sürdürülebilir ve erişilebilir lüks moda anlayışıyla yola çıkan 
                  MODA, bugün binlerce müşterinin güvendiği bir marka haline geldi.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                    alt="Founder Story - Old Mexican Tailor"
                    fill
                    className="object-cover"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="absolute inset-0 bg-black/20 rounded-2xl" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium text-lg drop-shadow-lg">Kurucu Hikayesi</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-8">
              <h3 className="text-2xl font-serif font-bold text-gray-900 text-center mb-12">
                Yolculuğumuzun <span className="text-accent-rose">Kilometre Taşları</span>
              </h3>
              
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-black"></div>
                
                <div className="space-y-12">
                  {[
                    { year: '2010', title: 'Kuruluş', description: 'İlk atölyemizi İstanbul\'da açtık ve ilk koleksiyonumuzu piyasaya sürdük.' },
                    { year: '2013', title: 'Büyüme', description: 'Online satış platformumuzu kurduk ve Türkiye genelinde kargo hizmeti başlattık.' },
                    { year: '2016', title: 'Uluslararasılaşma', description: 'İlk uluslararası mağazamızı Almanya\'da açtık.' },
                    { year: '2019', title: 'Sürdürülebilirlik', description: 'Çevre dostu üretim süreçlerine geçiş yaptık ve sürdürülebilirlik sertifikamızı aldık.' },
                    { year: '2024', title: 'Dijital Dönüşüm', description: 'Yeni e-ticaret platformumuz ve AI destekli kişisel alışveriş deneyimi.' }
                  ].map((milestone, index) => (
                    <div key={milestone.year} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                      <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                        <div className="bg-white p-6 rounded-xl shadow-lg luxury-hover">
                          <div className="text-2xl font-bold text-black mb-2">{milestone.year}</div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">{milestone.title}</h4>
                          <p className="text-gray-600">{milestone.description}</p>
                        </div>
                      </div>
                      
                      {/* Timeline dot */}
                      <div className="relative z-10">
                        <div className="w-4 h-4 bg-accent-rose rounded-full border-4 border-white shadow-lg"></div>
                      </div>
                      
                      <div className="w-1/2"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Değerlerimiz */}
        {activeSection === 'values' && (
          <div className="space-y-16 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Bizim <span className="text-accent-rose">Değerlerimiz</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                MODA olarak, her kararımızda ve her ürünümüzde bu temel değerleri rehber alıyoruz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div 
                  key={value.id} 
                  className="bg-white p-8 rounded-2xl shadow-lg luxury-hover group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-accent-rose to-accent-gold rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      <IconComponent type={value.icon} className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-accent-rose transition-colors duration-300">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ekibimiz */}
        {activeSection === 'team' && (
          <div className="space-y-16 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Bizim <span className="text-accent-rose">Ekibimiz</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                MODA'nın başarısının arkasındaki yetenekli ve tutkulu ekibimizle tanışın.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div 
                  key={member.id}
                  className="group"
                  onMouseEnter={() => setHoveredMember(member.id)}
                  onMouseLeave={() => setHoveredMember(null)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden luxury-hover">
                    {/* Profil fotoğrafı */}
                    <div className="relative aspect-[4/5] bg-gradient-to-br from-gray-100 to-gray-200">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center space-y-3">
                          <div className="w-20 h-20 bg-accent-rose/30 rounded-full mx-auto flex items-center justify-center">
                            <svg className="w-10 h-10 text-accent-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <p className="text-sm text-gray-500">{member.name}</p>
                        </div>
                      </div>
                      
                      {/* Sosyal medya overlay */}
                      <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
                        hoveredMember === member.id ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="flex gap-3">
                          {member.social.linkedin && (
                            <a 
                              href={member.social.linkedin}
                              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
                            >
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                              </svg>
                            </a>
                          )}
                          {member.social.instagram && (
                            <a 
                              href={member.social.instagram}
                              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
                            >
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986s11.987-5.368 11.987-11.986C24.014 5.367 18.635.001 12.017.001zm4.624 7.512l-2.077 9.746c-.155.726-.568 .905-1.152.562l-3.182-2.345-1.533 1.475c-.17.17-.312.312-.639.312l.228-3.244 5.889-5.323c.256-.228-.056-.353-.398-.125L8.777 12.979l-3.182-.994c-.692-.216-.705-.692.144-.994l12.418-4.785c.575-.216 1.078.138.889.994z"/>
                              </svg>
                            </a>
                          )}
                          {member.social.twitter && (
                            <a 
                              href={member.social.twitter}
                              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
                            >
                              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                              </svg>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Üye bilgileri */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-accent-rose transition-colors duration-300">
                        {member.name}
                      </h3>
                      <p className="text-accent-rose font-medium mb-3">{member.position}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vizyonumuz */}
        {activeSection === 'vision' && (
          <div className="space-y-16 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
                Bizim <span className="text-accent-rose">Vizyonumuz</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Geleceğe dair planlarımız ve moda dünyasında yaratmak istediğimiz değişim.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif font-bold text-gray-900">
                    Geleceğin <span className="text-accent-rose">Modası</span>
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    2030 yılına kadar sürdürülebilir moda alanında Türkiye'nin lider markası olmayı hedefliyoruz. 
                    Çevre dostu üretim süreçleri, etik çalışma koşulları ve yenilikçi tasarımlarla 
                    moda endüstrisinde pozitif bir değişim yaratmak istiyoruz.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { number: '100%', label: 'Sürdürülebilir Üretim', description: '2025 yılına kadar' },
                    { number: '50+', label: 'Ülkede Satış', description: 'Uluslararası büyüme' },
                    { number: '1M+', label: 'Mutlu Müşteri', description: 'Hedeflenen rakam' },
                    { number: '0', label: 'Karbon Ayak İzi', description: '2030 hedefi' }
                  ].map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                      <div className="text-2xl font-bold text-accent-rose mb-1">{stat.number}</div>
                      <div className="font-semibold text-gray-900 mb-1">{stat.label}</div>
                      <div className="text-sm text-gray-600">{stat.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] bg-gradient-to-br from-accent-rose/10 to-accent-gold/10 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-24 h-24 bg-accent-rose/30 rounded-full mx-auto flex items-center justify-center">
                        <svg className="w-12 h-12 text-accent-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                      <p className="text-lg text-gray-600">Geleceğin Vizyonu</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Misyonumuz */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 md:p-12 rounded-2xl">
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-serif font-bold text-gray-900">
                  Bizim <span className="text-accent-rose">Misyonumuz</span>
                </h3>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Her bireyin kendini özel hissetmesini sağlayacak, kaliteli ve sürdürülebilir moda ürünleri sunarak, 
                  moda endüstrisinde pozitif bir değişim yaratmak ve gelecek nesillere daha yaşanabilir bir dünya bırakmak.
                </p>
                
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  {['Kalite', 'Sürdürülebilirlik', 'İnovasyon', 'Müşteri Odaklılık', 'Etik Değerler'].map((value, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white text-accent-rose border border-accent-rose rounded-full text-sm font-medium hover:bg-accent-rose hover:text-white transition-colors duration-300"
                    >
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-accent-rose to-accent-gold py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Sorularınız, önerileriniz veya iş birliği teklifleriniz için bize ulaşın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/iletisim"
              className="px-8 py-4 bg-white text-accent-rose font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              İletişim
            </Link>
            <Link
              href="/koleksiyon"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-accent-rose transition-colors duration-300 inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Koleksiyonu İncele
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}