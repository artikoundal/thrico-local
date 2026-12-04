import { defineQuery } from 'next-sanity';
import type { SanityImageSource } from '@sanity/image-url';
import { client } from './client';
import { urlFor } from './image';

export interface SanityCategory {
  _id?: string;
  title: string;
  slug: string;
}

export interface SanityAuthor {
  name: string;
  slug?: string;
  image?: SanityImageSource | null;
}

export interface RawSanityPost {
  _id: string;
  _createdAt?: string;
  title: string;
  slug: string;
  publishedAt?: string | null;
  mainImage?: (SanityImageSource & { alt?: string }) | null;
  author?: SanityAuthor | null;
  categories?: SanityCategory[] | null;
  excerpt?: string | null;
  body?: any[] | null;
}

export interface BlogCardPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  publishedAt: string | null;
  image: string | null;
  imageFull: string | null;
  imageAlt: string;
  authorName: string | null;
  authorImage: string | null;
  categoryName: string;
  categorySlug: string;
  categorySlugs: string[];
  excerpt: string;
}

export interface BlogTocItem {
  id: string;
  title: string;
  blockKey: string;
}

export interface BlogDetailPost extends BlogCardPost {
  body: any[];
  toc: BlogTocItem[];
}

export interface BlogCategoryTab {
  name: string;
  slug: string;
}

export const ALL_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(coalesce(publishedAt, _createdAt) desc) {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    publishedAt,
    mainImage {
      ...,
      alt
    },
    "author": author->{
      name,
      "slug": slug.current,
      image
    },
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    },
    "excerpt": pt::text(body[_type == "block" && style == "normal"][0..1])
  }
`);

export const ALL_CATEGORIES_QUERY = defineQuery(`
  *[_type == "category" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(title asc) {
    _id,
    title,
    "slug": slug.current
  }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] {
    "slug": slug.current
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    publishedAt,
    mainImage {
      ...,
      alt
    },
    "author": author->{
      name,
      "slug": slug.current,
      image
    },
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    },
    "excerpt": pt::text(body[_type == "block" && style == "normal"][0..1]),
    body
  }
`);

export const RELATED_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && slug.current != $slug && !(_id in path("drafts.**"))]
  | order(coalesce(publishedAt, _createdAt) desc)[0...12] {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    publishedAt,
    mainImage {
      ...,
      alt
    },
    "author": author->{
      name,
      "slug": slug.current,
      image
    },
    "categories": categories[]->{
      _id,
      title,
      "slug": slug.current
    }
  }
`);

// Use uncached Sanity API endpoint with Next.js revalidation so newly published posts appear automatically
const freshClient = client.withConfig({ useCdn: false });

export function formatPostDate(dateStr?: string | null): string {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function getSafeImageUrl(
  source: SanityImageSource | null | undefined,
  width: number,
  height?: number
): string | null {
  if (!source || typeof source !== 'object' || !('asset' in source) || !source.asset) {
    return null;
  }
  try {
    let builder = urlFor(source).width(width).auto('format');
    if (height) {
      builder = builder.height(height).fit('crop');
    }
    return builder.url();
  } catch {
    return null;
  }
}

function cleanExcerpt(text?: string | null): string {
  if (!text) return '';
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= 220) return normalized;
  return `${normalized.slice(0, 217).trim()}...`;
}

export function extractTocFromBody(body?: any[] | null): BlogTocItem[] {
  if (!Array.isArray(body)) return [];
  const items: BlogTocItem[] = [];
  let h2Index = 0;

  for (const block of body) {
    if (block && block._type === 'block' && block.style === 'h2' && Array.isArray(block.children)) {
      const headingText = block.children
        .map((child: any) => (typeof child?.text === 'string' ? child.text : ''))
        .join('')
        .trim();
      if (headingText) {
        items.push({
          id: `section-${h2Index}`,
          title: headingText,
          blockKey: block._key || `h2-${h2Index}`,
        });
        h2Index += 1;
      }
    }
  }

  return items;
}

export function mapSanityPostToCard(raw: RawSanityPost): BlogCardPost {
  const validCategories = (raw.categories || []).filter(
    (c): c is SanityCategory => Boolean(c && c.title && c.slug)
  );
  const primaryCat = validCategories[0];
  const dateSource = raw.publishedAt || raw._createdAt || null;

  return {
    id: raw._id,
    slug: raw.slug,
    title: raw.title || 'Untitled Post',
    date: formatPostDate(dateSource),
    publishedAt: dateSource,
    image: getSafeImageUrl(raw.mainImage, 800),
    imageFull: getSafeImageUrl(raw.mainImage, 1400),
    imageAlt: raw.mainImage?.alt || raw.title || 'Blog post image',
    authorName: raw.author?.name || null,
    authorImage: getSafeImageUrl(raw.author?.image, 80, 80),
    categoryName: primaryCat?.title || 'Blog',
    categorySlug: primaryCat?.slug || 'uncategorized',
    categorySlugs: validCategories.map((c) => c.slug),
    excerpt: cleanExcerpt(raw.excerpt),
  };
}

export async function getAllSanityPosts(): Promise<BlogCardPost[]> {
  const rawPosts = await freshClient.fetch<RawSanityPost[]>(
    ALL_POSTS_QUERY,
    {},
    { next: { revalidate: 10 } }
  );
  return (rawPosts || []).map(mapSanityPostToCard);
}

export async function getAllSanityCategories(posts?: BlogCardPost[]): Promise<BlogCategoryTab[]> {
  const rawCats = await freshClient.fetch<SanityCategory[]>(
    ALL_CATEGORIES_QUERY,
    {},
    { next: { revalidate: 10 } }
  );

  const seen = new Set<string>(['all']);
  const tabs: BlogCategoryTab[] = [{ name: 'All', slug: 'all' }];

  for (const cat of rawCats || []) {
    if (cat?.slug && cat?.title && !seen.has(cat.slug)) {
      seen.add(cat.slug);
      tabs.push({ name: cat.title, slug: cat.slug });
    }
  }

  // Also include any category present on posts that wasn't returned above
  for (const post of posts || []) {
    if (post.categorySlug && post.categorySlug !== 'uncategorized' && !seen.has(post.categorySlug)) {
      seen.add(post.categorySlug);
      tabs.push({ name: post.categoryName, slug: post.categorySlug });
    }
  }

  return tabs;
}

export async function getSanityPostSlugs(): Promise<string[]> {
  const rows = await freshClient.fetch<{ slug: string }[]>(
    POST_SLUGS_QUERY,
    {},
    { next: { revalidate: 10 } }
  );
  return (rows || []).map((r) => r.slug).filter(Boolean);
}

export async function getSanityPostBySlug(slug: string): Promise<BlogDetailPost | null> {
  const raw = await freshClient.fetch<RawSanityPost | null>(
    POST_BY_SLUG_QUERY,
    { slug },
    { next: { revalidate: 10 } }
  );
  if (!raw) return null;

  const base = mapSanityPostToCard(raw);
  const body = Array.isArray(raw.body) ? raw.body : [];
  const toc = extractTocFromBody(body);

  return {
    ...base,
    body,
    toc,
  };
}

export async function getRelatedSanityPosts(
  currentSlug: string,
  primaryCategorySlug: string
): Promise<BlogCardPost[]> {
  const rawList = await freshClient.fetch<RawSanityPost[]>(
    RELATED_POSTS_QUERY,
    { slug: currentSlug },
    { next: { revalidate: 10 } }
  );
  const mapped = (rawList || []).map(mapSanityPostToCard);
  const sameCat = mapped.filter(
    (p) => p.categorySlug === primaryCategorySlug || p.categorySlugs.includes(primaryCategorySlug)
  );
  const others = mapped.filter(
    (p) => p.categorySlug !== primaryCategorySlug && !p.categorySlugs.includes(primaryCategorySlug)
  );
  return [...sameCat, ...others].slice(0, 3);
}

// ============================================================================
// Events Queries & Helpers
// ============================================================================

export interface RawSanityGalleryImage {
  _key?: string;
  asset?: any;
  alt?: string;
  hotspot?: any;
  crop?: any;
}

export interface RawSanityEvent {
  _id: string;
  _createdAt?: string;
  title: string;
  slug: string;
  eventDate?: string | null;
  venue?: string | null;
  mainImage?: (SanityImageSource & { alt?: string }) | null;
  excerpt?: string | null;
  description?: any[] | null;
  videoUrl?: string | null;
  videoTitle?: string | null;
  gallery?: RawSanityGalleryImage[] | null;
}

export interface EventGalleryItem {
  src: string;
  thumb: string;
  alt: string;
}

export interface EventCardItem {
  id: string;
  slug: string;
  title: string;
  eventDate: string | null;
  shortDate: string;
  fullDate: string;
  venue: string;
  image: string | null;
  imageFull: string | null;
  imageAlt: string;
  excerpt: string;
}

export interface EventDetailItem extends EventCardItem {
  description: any[];
  videoEmbedUrl: string | null;
  videoTitle: string;
  gallery: EventGalleryItem[];
}

export const ALL_EVENTS_QUERY = defineQuery(`
  *[_type == "event" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(coalesce(eventDate, _createdAt) desc) {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    eventDate,
    venue,
    mainImage {
      ...,
      alt
    },
    "excerpt": pt::text(description[_type == "block" && style == "normal"][0..1])
  }
`);

export const EVENT_SLUGS_QUERY = defineQuery(`
  *[_type == "event" && defined(slug.current) && !(_id in path("drafts.**"))] {
    "slug": slug.current
  }
`);

export const EVENT_BY_SLUG_QUERY = defineQuery(`
  *[_type == "event" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    eventDate,
    venue,
    mainImage {
      ...,
      alt
    },
    "excerpt": pt::text(description[_type == "block" && style == "normal"][0..1]),
    description,
    videoUrl,
    videoTitle,
    gallery[] {
      ...,
      alt
    }
  }
`);

export const RELATED_EVENTS_QUERY = defineQuery(`
  *[_type == "event" && defined(slug.current) && slug.current != $slug && !(_id in path("drafts.**"))]
  | order(coalesce(eventDate, _createdAt) desc)[0...3] {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    eventDate,
    venue,
    mainImage {
      ...,
      alt
    },
    "excerpt": pt::text(description[_type == "block" && style == "normal"][0..1])
  }
`);

export function formatEventDate(
  dateStr?: string | null,
  monthStyle: 'short' | 'long' = 'long'
): string {
  if (!dateStr) return '';
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    if (Number.isNaN(utcDate.getTime())) return '';
    return utcDate.toLocaleDateString('en-US', {
      month: monthStyle,
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }

  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-US', {
    month: monthStyle,
    day: 'numeric',
    year: 'numeric',
  });
}

export function normalizeVideoEmbedUrl(rawUrl?: string | null): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        return trimmed;
      }
      if (parsed.pathname === '/watch') {
        const videoId = parsed.searchParams.get('v');
        if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const videoId = parsed.pathname.split('/')[2];
        if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      }
      if (parsed.pathname.startsWith('/live/')) {
        const videoId = parsed.pathname.split('/')[2];
        if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    if (host === 'youtu.be') {
      const videoId = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    if (host === 'vimeo.com') {
      const videoId = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (videoId && /^\d+$/.test(videoId)) {
        return `https://player.vimeo.com/video/${videoId}`;
      }
    }

    if (host === 'player.vimeo.com') {
      return trimmed;
    }

    return trimmed;
  } catch {
    return null;
  }
}

export function mapSanityEventToCard(raw: RawSanityEvent): EventCardItem {
  const dateSource = raw.eventDate || raw._createdAt || null;

  return {
    id: raw._id,
    slug: raw.slug,
    title: raw.title || 'Untitled Event',
    eventDate: dateSource,
    shortDate: formatEventDate(dateSource, 'short'),
    fullDate: formatEventDate(dateSource, 'long'),
    venue: raw.venue || '',
    image: getSafeImageUrl(raw.mainImage, 800),
    imageFull: getSafeImageUrl(raw.mainImage, 1400),
    imageAlt: raw.mainImage?.alt || raw.title || 'Event image',
    excerpt: cleanExcerpt(raw.excerpt),
  };
}

export async function getAllSanityEvents(): Promise<EventCardItem[]> {
  const rawEvents = await freshClient.fetch<RawSanityEvent[]>(
    ALL_EVENTS_QUERY,
    {},
    { next: { revalidate: 10 } }
  );
  return (rawEvents || []).map(mapSanityEventToCard);
}

export async function getSanityEventSlugs(): Promise<string[]> {
  const rows = await freshClient.fetch<{ slug: string }[]>(
    EVENT_SLUGS_QUERY,
    {},
    { next: { revalidate: 10 } }
  );
  return (rows || []).map((r) => r.slug).filter(Boolean);
}

export async function getSanityEventBySlug(slug: string): Promise<EventDetailItem | null> {
  const raw = await freshClient.fetch<RawSanityEvent | null>(
    EVENT_BY_SLUG_QUERY,
    { slug },
    { next: { revalidate: 10 } }
  );
  if (!raw) return null;

  const base = mapSanityEventToCard(raw);
  const gallery: EventGalleryItem[] = (raw.gallery || [])
    .map((item) => {
      const src = getSafeImageUrl(item, 1600);
      const thumb = getSafeImageUrl(item, 800);
      if (!src || !thumb) return null;
      return {
        src,
        thumb,
        alt: item.alt || base.title,
      };
    })
    .filter((item): item is EventGalleryItem => Boolean(item));

  return {
    ...base,
    description: Array.isArray(raw.description) ? raw.description : [],
    videoEmbedUrl: normalizeVideoEmbedUrl(raw.videoUrl),
    videoTitle: raw.videoTitle || base.title,
    gallery,
  };
}

export async function getRelatedSanityEvents(currentSlug: string): Promise<EventCardItem[]> {
  const rawList = await freshClient.fetch<RawSanityEvent[]>(
    RELATED_EVENTS_QUERY,
    { slug: currentSlug },
    { next: { revalidate: 10 } }
  );
  return (rawList || []).map(mapSanityEventToCard);
}

