'use client';

import { createContext, useContext } from 'react';
import { SOLUTION_DETAIL_SLUGS } from '../data/solutionsData';
import { BUILT_FOR_ROUTE_ALIASES, BUILT_FOR_SLUGS } from '../data/builtForData';

export const STATIC_PAGES = new Set([
  'home',
  'contact-us',
  'pricing',
  'about-us',
  'careers',
  'roi-calculator',
  'gamification',
  'solutions',
  'thriving-communities',
  'podcasts',
  'insights',
  'ambassadors',
  'blog',
  'event',
  'faqs',
]);

export function normalizeRoute(raw) {
  const input = String(raw || '').trim();
  const [rawPath, rawAnchor] = input.replace(/^#\/?/, '').split('#');
  const cleaned = (rawPath || '').replace(/^\/+|\/+$/g, '');

  let route = 'home';
  if (!cleaned || cleaned === 'home') {
    route = 'home';
  } else if (cleaned === 'about') {
    route = 'about-us';
  } else if (cleaned === 'career') {
    route = 'careers';
  } else if (cleaned === 'events') {
    route = 'event';
  } else if (cleaned === 'book-a-demo') {
    route = 'contact-us';
  } else if (cleaned === 'blog-single') {
    route = 'blog/customer-engagement-platform';
  } else if (cleaned.startsWith('blog/')) {
    route = cleaned;
  } else if (cleaned.startsWith('events/')) {
    route = `event/${cleaned.slice('events/'.length)}`;
  } else if (cleaned.startsWith('event/')) {
    route = cleaned;
  } else if (cleaned.startsWith('built-for/')) {
    const bfSlug = cleaned.slice('built-for/'.length);
    if (BUILT_FOR_SLUGS.includes(bfSlug)) {
      route = `built-for/${bfSlug}`;
    } else if (BUILT_FOR_ROUTE_ALIASES[bfSlug]) {
      route = BUILT_FOR_ROUTE_ALIASES[bfSlug];
    } else {
      route = 'built-for/d2c-brands';
    }
  } else if (BUILT_FOR_ROUTE_ALIASES[cleaned]) {
    route = BUILT_FOR_ROUTE_ALIASES[cleaned];
  } else if (cleaned.startsWith('solutions/')) {
    const solSlug = cleaned.slice('solutions/'.length);
    route = SOLUTION_DETAIL_SLUGS.includes(solSlug) ? `solutions/${solSlug}` : 'solutions';
  } else if (STATIC_PAGES.has(cleaned)) {
    route = cleaned;
  }

  return { route, anchor: rawAnchor || '' };
}

export function routeToPath(raw) {
  const { route, anchor } = normalizeRoute(raw);
  const basePath = route === 'home' ? '/' : `/${route}`;
  return anchor ? `${basePath}#${anchor}` : basePath;
}

export function pathToRoute(pathname) {
  return normalizeRoute(pathname || '/').route;
}

export function isRouteHash(hashValue) {
  const cleaned = String(hashValue || '').replace(/^#\/?|^\/+|\/+$/g, '');
  if (!cleaned) return false;
  if (
    cleaned === 'home' ||
    cleaned === 'about' ||
    cleaned === 'career' ||
    cleaned === 'events' ||
    cleaned === 'book-a-demo' ||
    cleaned === 'blog-single' ||
    STATIC_PAGES.has(cleaned) ||
    Boolean(BUILT_FOR_ROUTE_ALIASES[cleaned])
  ) {
    return true;
  }
  return (
    cleaned.startsWith('solutions/') ||
    cleaned.startsWith('built-for/') ||
    cleaned.startsWith('blog/') ||
    cleaned.startsWith('event/') ||
    cleaned.startsWith('events/')
  );
}

export const NavigationContext = createContext<{
  currentPage: string;
  setCurrentPage: (target?: string) => void;
}>({
  currentPage: 'home',
  setCurrentPage: () => {},
});

export function useAppNavigation() {
  return useContext(NavigationContext);
}

