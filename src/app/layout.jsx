import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';
import JsonLd from '@/components/JsonLd';
import { business } from '@/data/business.js';

export const metadata = {
  metadataBase: new URL(business.website),
  title: {
    default: 'Waterproofing Services in Coimbatore, Pollachi & Udumalpet',
    template: `%s | ${business.name}`,
  },
  description: 'Expert terrace waterproofing, building waterproofing, exterior wall waterproofing, crack filling & roof tile epoxy grouting in Coimbatore, Pollachi, Udumalpet & Tiruppur. Free site inspection.',
  keywords: [
    'waterproofing services in Coimbatore',
    'waterproofing contractors in Coimbatore',
    'terrace waterproofing Coimbatore',
    'building waterproofing Coimbatore',
    'exterior waterproofing Coimbatore',
    'crack filling Coimbatore',
    'roof tile epoxy grouting Coimbatore',
    'exterior and interior wall waterproofing Coimbatore',
    'roof cool coating Coimbatore',
    'heat-reflective roof painting Coimbatore',
    'solar-reflective terrace coating',
    'cementitious waterproofing Coimbatore',
    'liquid waterproofing membranes',
    'bituminous waterproofing Coimbatore',
    'polyurethane PU acrylic coatings',
    '2K waterproofing Coimbatore',
    'roof seal and rain coating',
    'advance damproofing Coimbatore',
    'advanced damp proofing Coimbatore',
    'hydro shield waterproofing Coimbatore',
    'roof leakage solution Coimbatore',
    'roof repair work Coimbatore',
    'terrace rain coating Coimbatore',
    'terrace cool coating Coimbatore',
    'water tank and sumps waterproofing Coimbatore',
    'cracks joints and parapets waterproofing',
    'basement and foundation waterproofing Coimbatore',
    'roof protection and building protective waterproofing',
    'bathroom and wet area waterproofing Coimbatore',
    'bathroom leakage repair Coimbatore',
    'PU injection grouting Coimbatore',
    'waterproofing services Pollachi',
    'waterproofing services Udumalpet',
    'waterproofing services Tiruppur',
  ],
  authors: [{ name: business.name, url: business.website }],
  creator: business.name,
  publisher: business.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: business.website,
    siteName: business.name,
    title: 'Waterproofing Services in Coimbatore, Pollachi & Udumalpet',
    description: 'Terrace waterproofing, building waterproofing, exterior waterproofing, crack filling and roof tile epoxy grouting across Coimbatore, Pollachi, Udumalpet and Tiruppur.',
    images: [
      {
        url: '/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Coimbatore Waterproofing Experts - Building Protection Specialists',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Waterproofing Services in Coimbatore, Pollachi & Udumalpet',
    description: 'Expert terrace, building & exterior waterproofing, crack filling and roof tile epoxy grouting across Coimbatore and Pollachi.',
    images: ['/images/og/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  verification: {
    google: 'googlec196ab544be4c786',
  },
  alternates: {
    canonical: './',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/images/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/images/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/images/brand/icon-192.png', sizes: '192x192' },
    ],
  },
};

export const viewport = {
  themeColor: '#1F1F1F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${business.website}/#organization`,
    name: business.name,
    legalName: business.legalName,
    url: business.website,
    logo: `${business.website}/images/brand/logo-coimbatore-waterproofing-experts.png`,
    image: `${business.website}/images/og/og-default.jpg`,
    description: 'Specialist waterproofing contractors providing terrace, roof, bathroom, basement, water tank, PU injection and concrete repair solutions across Coimbatore district.',
    telephone: business.phoneRaw,
    email: business.email,
    foundingDate: `${business.establishedYear}`,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      addressLocality: business.addressLocality,
      addressRegion: business.addressRegion,
      postalCode: business.postalCode,
      addressCountry: business.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.coordinates.latitude,
      longitude: business.coordinates.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Coimbatore' },
      { '@type': 'Place', name: 'RS Puram, Coimbatore' },
      { '@type': 'Place', name: 'Peelamedu, Coimbatore' },
      { '@type': 'Place', name: 'Saravanampatti, Coimbatore' },
      { '@type': 'Place', name: 'Gandhipuram, Coimbatore' },
      { '@type': 'Place', name: 'Saibaba Colony, Coimbatore' },
      { '@type': 'Place', name: 'Vadavalli, Coimbatore' },
      { '@type': 'City', name: 'Pollachi' },
      { '@type': 'City', name: 'Udumalpet' },
      { '@type': 'City', name: 'Tiruppur' },
    ],
    serviceType: [
      'Terrace Waterproofing',
      'Roof Waterproofing',
      'PU Injection Grouting',
      'Basement Waterproofing',
      'Water Tank Waterproofing',
      'Building Waterproofing',
      'Exterior Waterproofing',
      'Crack Filling',
      'Roof Tile Epoxy Grouting',
      'Exterior and Interior Wall Waterproofing',
      'Roof Cool Coating',
      'Heat-Reflective Roof Painting',
      'Solar-Reflective Terrace Coating',
      'Cementitious Waterproofing',
      'Liquid Waterproofing Membranes',
      'Bituminous Waterproofing',
      'Polyurethane and Acrylic Coatings',
      '2K Waterproofing',
      'Roof Seal and Rain Coating',
      'Advance Damproofing',
      'Hydro Shield Waterproofing',
      'Roof Leakage Solution',
      'Roof Repair Work',
      'Terrace Rain Coating',
      'Terrace Cool Coating',
      'Water Tank and Sumps Waterproofing',
      'Cracks, Joints and Parapets Waterproofing',
      'Basement and Foundation Waterproofing',
      'Roof Protection & Building Protective Work',
      'Bathroom and Wet Area Waterproofing',
      'Bathroom Waterproofing',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    sameAs: [
      business.social.facebook,
      business.social.instagram,
    ],
  };

  return (
    <html lang="en-IN">
      <head>
        {/* Google Ads Tag preserved from live site */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${business.googleAdsId}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${business.googleAdsId}');
            `,
          }}
        />
        <JsonLd data={localBusinessSchema} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
