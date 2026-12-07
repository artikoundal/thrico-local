'use client';

import React, { useCallback, useEffect, useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import {
  NavigationContext,
  isRouteHash,
  pathToRoute,
  routeToPath,
} from '../context/NavigationContext';
import { initThemeScripts } from '../scripts/theme-scripts';

export default function AppShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const currentPage = useMemo(() => pathToRoute(pathname), [pathname]);

  const setCurrentPage = useCallback(
    (target) => {
      const nextUrl = routeToPath(target);
      router.push(nextUrl);
    },
    [router]
  );

  // Load Bootstrap JS bundle on the client only
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js').catch(() => {});
  }, []);

  // Bridge any legacy #route hashes (e.g. /#pricing or #contact-us) to Next.js routes
  useEffect(() => {
    const syncLegacyHash = () => {
      const rawHash = window.location.hash || '';
      if (rawHash && isRouteHash(rawHash)) {
        router.replace(routeToPath(rawHash));
      }
    };
    syncLegacyHash();
    window.addEventListener('hashchange', syncLegacyHash);
    return () => window.removeEventListener('hashchange', syncLegacyHash);
  }, [router]);

  // Re-run theme scripts & scroll handling on route transitions
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && !isRouteHash(hash)) {
      const anchorId = hash.slice(1);
      const timerScroll = setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      const timerInit = setTimeout(() => {
        initThemeScripts();
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      }, 60);
      return () => {
        clearTimeout(timerScroll);
        clearTimeout(timerInit);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const timer = setTimeout(() => {
      initThemeScripts();
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Delegated SPA navigation for plain internal <a href="/..."> links
  const handleAppClick = useCallback(
    (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const anchor = e.target.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download') || anchor.hasAttribute('data-bs-toggle')) return;

      const href = anchor.getAttribute('href') || '';
      if (!href) return;

      if (href.startsWith('#')) {
        if (isRouteHash(href)) {
          e.preventDefault();
          router.push(routeToPath(href));
        }
        return;
      }

      if (href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        router.push(href);
      }
    },
    [router]
  );

  const isStandaloneRoute = pathname?.startsWith('/admin') || pathname?.startsWith('/studio');

  const contextValue = useMemo(
    () => ({ currentPage, setCurrentPage }),
    [currentPage, setCurrentPage]
  );

  if (isStandaloneRoute) {
    return <>{children}</>;
  }

  return (
    <NavigationContext.Provider value={contextValue}>
      <div className="thrico-app-root" onClick={handleAppClick}>
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main id="primary" className="site-main">
          {children}
        </main>
        <Footer setCurrentPage={setCurrentPage} />
      </div>
    </NavigationContext.Provider>
  );
}

