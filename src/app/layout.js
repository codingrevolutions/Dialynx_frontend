import { Inter, Outfit } from 'next/font/google';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import MobileFloatingCTA from '../components/layout/MobileFloatingCTA.jsx';
import Breadcrumbs from '../components/seo/Breadcrumbs.jsx';
import JsonLd from '../components/seo/JsonLd.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import LoginModal from '../components/auth/LoginModal.jsx';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'DIALYNX: Expert Surgeons | Modern Partner Hospitals | Cashless Surgical Care',
    template: '%s | DIALYNX Care',
  },
  description: 'DIALYNX provides painless laparoscopic and laser surgical treatments for piles, hernia, kidney stones, cataracts, and 50+ diseases with 24-hour recovery and full insurance coordination.',
  keywords: ['healthcare', 'surgery', 'laser piles treatment', 'kidney stone laser surgery', 'hernia laparoscopic surgery', 'cataract surgery', 'cashless health insurance'],
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'DIALYNX: Specialised Surgical Care Made Hassle-Free',
    description: 'Book a free appointment with expert surgeons at modern local hospitals. Cashless treatment & free pickup-drop services.',
    url: './',
    siteName: 'DIALYNX',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DIALYNX: Specialised Surgical Care Made Hassle-Free',
    description: 'Painless laparoscopic and laser treatments with expert surgeons. Same-day discharge & post-surgery care.',
  },
};

export default function RootLayout({ children }) {
  // Global Organization Schema Markup for SEO
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    'name': 'DIALYNX',
    'url': 'http://localhost:3000',
    'logo': 'http://localhost:3000/logo.png', // Fallback brand image
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+91-800-555-0199',
      'contactType': 'customer service',
      'areaServed': 'IN',
      'availableLanguage': ['en', 'hi']
    },
    'sameAs': [
      'https://facebook.com/dialynx',
      'https://twitter.com/dialynx',
      'https://youtube.com/dialynx'
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <JsonLd schema={orgSchema} />
      </head>
      <body>
        <AuthProvider>
          <Header />
          <Breadcrumbs />
          <main style={{ minHeight: '80vh' }}>
            {children}
          </main>
          <Footer />
          <MobileFloatingCTA />
          <LoginModal />
        </AuthProvider>
      </body>
    </html>
  );
}
