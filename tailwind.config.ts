import type { Config } from "tailwindcss";

/**
 * Tailwind CSS Konfigürasyonu - MODA Lüks Moda Kataloğu
 * Özel renk paleti, fontlar ve tasarım sistemi ayarları
 * Pastel renkler ve lüks tasarım için optimize edilmiş
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Özel renk paleti - Lüks ve pastel tonlar
      colors: {
        // Ana renkler
        background: "var(--background)",
        foreground: "var(--foreground)",
        
        // Pastel renk paleti
        'pastel-pink': '#f8e8e8',
        'pastel-lavender': '#f0e8ff',
        'pastel-mint': '#e8f8f0',
        'pastel-peach': '#fff0e8',
        'pastel-blue': '#e8f0ff',
        
        // Accent renkler
        'accent-rose': '#d4a574',
        'accent-gold': '#c9a96e',
        'accent-sage': '#a8b5a0',
        
        // Genişletilmiş gri paleti
        gray: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      
      // Özel font aileleri
      fontFamily: {
        'serif': ['var(--font-playfair)', 'Playfair Display', 'serif'],
        'sans': ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      
      // Özel gölge efektleri
      boxShadow: {
        'soft': '0 2px 20px rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 30px rgba(0, 0, 0, 0.12)',
        'strong': '0 8px 40px rgba(0, 0, 0, 0.16)',
        'luxury': '0 10px 50px rgba(212, 165, 116, 0.15)',
      },
      
      // Özel border radius değerleri
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '32px',
      },
      
      // Özel spacing değerleri
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      // Özel animasyon süreleri
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      
      // Özel animasyonlar
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      
      // Keyframe animasyonları
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideInRight: {
          '0%': {
            opacity: '0',
            transform: 'translateX(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
      },
      
      // Özel backdrop blur değerleri
      backdropBlur: {
        'xs': '2px',
      },
      
      // Özel gradient renkleri
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #d4a574 0%, #c9a96e 50%, #a8b5a0 100%)',
        'gradient-pastel': 'linear-gradient(135deg, #f8e8e8 0%, #f0e8ff 25%, #e8f8f0 50%, #fff0e8 75%, #e8f0ff 100%)',
        'gradient-soft': 'linear-gradient(135deg, rgba(212, 165, 116, 0.1) 0%, rgba(168, 181, 160, 0.1) 100%)',
      },
      
      // Responsive breakpoint'ler
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
    },
  },
  plugins: [
    // Özel CSS utilities ekleme
    function({ addUtilities }: { addUtilities: any }) {
      const newUtilities = {
        // Lüks hover efekti
        '.luxury-hover': {
          transition: 'all 0.3s ease-out',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.12)',
          },
        },
        
        // Gradient text efekti
        '.text-gradient': {
          background: 'linear-gradient(135deg, #d4a574 0%, #c9a96e 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        
        // Glassmorphism efekti
        '.glass': {
          background: 'rgba(255, 255, 255, 0.25)',
          'backdrop-filter': 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
        },
      };
      
      addUtilities(newUtilities);
    },
  ],
};

export default config;