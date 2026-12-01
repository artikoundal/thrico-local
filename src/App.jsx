import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import {
  AboutUsPage,
  AmbassadorsPage,
  BlogDetailPage,
  BlogPage,
  CareersPage,
  ContactUsPage,
  EventDetailPage,
  EventsPage,
  FaqsPage,
  GamificationPage,
  HomePage,
  InsightsPage,
  PodcastsPage,
  PricingPage,
  RoiCalculatorPage,
  ThrivingCommunitiesPage,
} from './pages';
import { initThemeScripts } from './scripts/theme-scripts';

const STATIC_PAGES = new Set([
  'home',
  'contact-us',
  'pricing',
  'about-us',
  'careers',
  'roi-calculator',
  'gamification',
  'thriving-communities',
  'podcasts',
  'insights',
  'ambassadors',
  'blog',
  'event',
  'faqs',
]);

function normalizeRoute(raw) {
  const cleaned = (raw || '').replace(/^#\/?|^\/+|\/+$/g, '');
  if (!cleaned) return 'home';
  if (cleaned === 'about') return 'about-us';
  if (cleaned === 'career') return 'careers';
  if (cleaned === 'events') return 'event';
  if (cleaned === 'blog-single') return 'blog/customer-engagement-platform';
  if (cleaned.startsWith('blog/')) return cleaned;
  if (cleaned.startsWith('events/')) return `event/${cleaned.slice('events/'.length)}`;
  if (cleaned.startsWith('event/')) return cleaned;
  if (STATIC_PAGES.has(cleaned)) return cleaned;
  return 'home';
}

function parseRoute() {
  const hash = (window.location.hash || '').replace(/^#\/?/, '');
  if (hash) {
    return normalizeRoute(hash);
  }
  return normalizeRoute(window.location.pathname);
}

export default function App() {
  const [currentPage, setCurrentPageState] = useState(parseRoute);

  const setCurrentPage = useCallback((page) => {
    const target = normalizeRoute(page);
    setCurrentPageState(target);
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  useEffect(() => {
    const onRouteChange = () => {
      setCurrentPageState(parseRoute());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      initThemeScripts();
    }, 50);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const renderPage = () => {
    if (currentPage === 'contact-us') return <ContactUsPage />;
    if (currentPage === 'pricing') return <PricingPage />;
    if (currentPage === 'about-us') return <AboutUsPage />;
    if (currentPage === 'careers') return <CareersPage />;
    if (currentPage === 'roi-calculator') return <RoiCalculatorPage />;
    if (currentPage === 'gamification') return <GamificationPage />;
    if (currentPage === 'thriving-communities') return <ThrivingCommunitiesPage />;
    if (currentPage === 'podcasts') return <PodcastsPage />;
    if (currentPage === 'insights') return <InsightsPage />;
    if (currentPage === 'ambassadors') return <AmbassadorsPage />;
    if (currentPage === 'blog') return <BlogPage setCurrentPage={setCurrentPage} />;
    if (currentPage.startsWith('blog/')) {
      return <BlogDetailPage slug={currentPage.slice(5)} setCurrentPage={setCurrentPage} />;
    }
    if (currentPage === 'event') return <EventsPage setCurrentPage={setCurrentPage} />;
    if (currentPage.startsWith('event/')) {
      return <EventDetailPage slug={currentPage.slice(6)} setCurrentPage={setCurrentPage} />;
    }
    if (currentPage === 'faqs') return <FaqsPage />;
    return <HomePage setCurrentPage={setCurrentPage} />;
  };

  return (
    <div className="thrico-app-root">
      {/* Persistent Navigation Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Active Page */}
      <main id="primary" className="site-main">
        {renderPage()}
      </main>

      {/* Persistent Navigation Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
