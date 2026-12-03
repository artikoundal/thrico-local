import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.css';
import AppShell from '../components/AppShell';
import ExternalScripts from '../components/ExternalScripts';

export const metadata = {
  title: 'Thrico - Gamified Community Infrastructure | Build Thriving Communities',
  description:
    'Build and grow thriving communities with Thrico. Engage members, strengthen relationships, drive loyalty, and turn community connections into growth.',
  icons: {
    icon: [
      {
        url: 'https://thrico.com/wp-content/uploads/2026/07/cropped-Thrico_App_Icon_Color-1-32x32.png',
        sizes: '32x32',
      },
    ],
    apple: [
      {
        url: 'https://thrico.com/wp-content/uploads/2026/07/cropped-Thrico_App_Icon_Color-1-180x180.png',
      },
    ],
  },
};

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://thrico.com/#organization',
  name: 'Thrico',
  url: 'https://thrico.com/',
  logo: {
    '@type': 'ImageObject',
    url: 'https://thrico.com/wp-content/uploads/2026/07/cropped-Thrico_App_Icon_Color-1.png',
  },
  description:
    'Build and grow thriving communities with Thrico. Engage members, strengthen relationships, drive loyalty, and turn community connections into growth.',
  email: 'connect@thrico.com',
  telephone: '+91-91751-00108',
  sameAs: [
    'https://www.linkedin.com/company/thrico/',
    'https://www.facebook.com/thrico.official',
    'https://www.instagram.com/thrico.official/',
    'https://x.com/thrico_official',
    'https://www.youtube.com/@thrico.official',
  ],
};

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://thrico.com/#website',
  url: 'https://thrico.com/',
  name: 'Thrico',
  publisher: {
    '@id': 'https://thrico.com/#organization',
  },
};

const SOFTWARE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://thrico.com/#software',
  name: 'Thrico',
  url: 'https://thrico.com/',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, iOS, Android',
  description:
    'Unified community management platform - gamification, social feed, events, forums, jobs, marketplace, mentorship, and more, delivered as a white-label branded app and website.',
  author: {
    '@id': 'https://thrico.com/#organization',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Montserrat:wght@400;500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Sometype+Mono:wght@400;500;600&family=Unbounded:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
        />
      </head>
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
        <ExternalScripts />
      </body>
    </html>
  );
}

