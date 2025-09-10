import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Modern ve lüks tipografi için font ayarları
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

// SEO optimizasyonu için metadata
export const metadata: Metadata = {
  title: "MODA - Lüks Moda Kataloğu",
  description: "Modern ve şık tasarımlarla dolu lüks moda koleksiyonumuz. En yeni trendler ve zamansız parçalar.",
  keywords: "moda, lüks, koleksiyon, tasarım, giyim, stil, trend",
  authors: [{ name: "MODA" }],
  creator: "MODA",
  publisher: "MODA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} ${playfairDisplay.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
