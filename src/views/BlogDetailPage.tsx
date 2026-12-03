'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { PortableText, type PortableTextBlock, type PortableTextComponents } from 'next-sanity';
import { useAppNavigation } from '../context/NavigationContext';
import { urlFor } from '../sanity/lib/image';
import type { RichTableBlockValue } from '../sanity/lib/htmlTableToPortableText';
import type { BlogCardPost, BlogDetailPost } from '../sanity/lib/queries';
import '../styles/resources-shared.css';

interface LegacyRichTableCell {
  _key?: string;
  content?: PortableTextBlock[];
  text?: string;
}

interface TableRendererProps {
  value?: Omit<Partial<RichTableBlockValue>, 'rows'> & {
    rows?: Array<{
      _key?: string;
      title?: string;
      cells?: LegacyRichTableCell[];
    }>;
  };
  cellComponents: PortableTextComponents;
}

function RichTableBlockView({ value, cellComponents }: TableRendererProps) {
  const rows = Array.isArray(value?.rows) ? value.rows : [];
  const rawHeaders = Array.isArray(value?.columnHeaders) ? value.columnHeaders : [];
  const hasColumnTitles = Boolean(value?.hasColumnTitles);
  const hasRowTitles = Boolean(value?.hasRowTitles);

  const sortedHeaders = [...rawHeaders].sort(
    (a, b) => (a?.cellIndex ?? 0) - (b?.cellIndex ?? 0),
  );
  const maxRowCells = rows.reduce(
    (max, row) => Math.max(max, Array.isArray(row?.cells) ? row.cells.length : 0),
    0,
  );
  const colCount = Math.max(sortedHeaders.length, maxRowCells);

  if (colCount === 0 && rows.length === 0) {
    return null;
  }

  return (
    <div className="blog-rich-table-wrap">
      <table className="blog-rich-table">
        {hasColumnTitles && colCount > 0 && (
          <thead>
            <tr>
              {hasRowTitles && <th scope="col" className="blog-rich-table-corner" />}
              {Array.from({ length: colCount }, (_, colIdx) => {
                const header = sortedHeaders[colIdx];
                return (
                  <th key={header?._key || `col-${colIdx}`} scope="col">
                    {header?.title || ''}
                  </th>
                );
              })}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, rowIdx) => {
            const cells = Array.isArray(row?.cells) ? row.cells : [];
            return (
              <tr key={row?._key || `row-${rowIdx}`}>
                {hasRowTitles && (
                  <th scope="row" className="blog-rich-table-row-header">
                    {row?.title || ''}
                  </th>
                )}
                {Array.from({ length: colCount }, (_, colIdx) => {
                  const cell = cells[colIdx];
                  const cellContent = Array.isArray(cell?.content) ? cell.content : [];
                  return (
                    <td key={cell?._key || `cell-${rowIdx}-${colIdx}`}>
                      {cellContent.length > 0 ? (
                        <PortableText value={cellContent} components={cellComponents} />
                      ) : cell?.text ? (
                        cell.text
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const ROUTE_LOOKUP: Record<string, string> = {
  '': 'home',
  pricing: 'pricing',
  'about-us': 'about-us',
  about: 'about-us',
  careers: 'careers',
  career: 'careers',
  'roi-calculator': 'roi-calculator',
  gamification: 'gamification',
  solutions: 'solutions',
  'contact-us': 'contact-us',
  'thriving-communities': 'thriving-communities',
  podcasts: 'podcasts',
  insights: 'insights',
  ambassadors: 'ambassadors',
  blog: 'blog',
  event: 'event',
  events: 'event',
  faqs: 'faqs',
};

interface BlogDetailPageProps {
  post: BlogDetailPost;
  relatedPosts?: BlogCardPost[];
  setCurrentPage?: (page?: string) => void;
}

export default function BlogDetailPage({
  post,
  relatedPosts = [],
  setCurrentPage: propSetCurrentPage,
}: BlogDetailPageProps) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const tocItems = useMemo(() => post.toc || [], [post.toc]);

  const tocIdByBlockKey = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of tocItems) {
      map.set(item.blockKey, item.id);
    }
    return map;
  }, [tocItems]);

  const portableTextComponents = useMemo<PortableTextComponents>(() => {
    let fallbackH2Counter = 0;

    const sharedMarks: PortableTextComponents['marks'] = {
      strong: ({ children }) => <strong>{children}</strong>,
      em: ({ children }) => <em>{children}</em>,
      underline: ({ children }) => <u>{children}</u>,
      code: ({ children }) => <code>{children}</code>,
      link: ({ children, value }) => {
        const href = typeof value?.href === 'string' ? value.href : '#';
        const isExternal = href.startsWith('http://') || href.startsWith('https://');
        return (
          <a
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
          >
            {children}
          </a>
        );
      },
    };

    const sharedLists: PortableTextComponents['list'] = {
      bullet: ({ children }) => <ul>{children}</ul>,
      number: ({ children }) => <ol>{children}</ol>,
    };

    const sharedListItems: PortableTextComponents['listItem'] = {
      bullet: ({ children }) => <li>{children}</li>,
      number: ({ children }) => <li>{children}</li>,
    };

    const tableCellComponents: PortableTextComponents = {
      block: {
        h1: ({ children }) => <strong>{children}</strong>,
        h2: ({ children }) => <strong>{children}</strong>,
        h3: ({ children }) => <strong>{children}</strong>,
        h4: ({ children }) => <strong>{children}</strong>,
        blockquote: ({ children }) => <blockquote>{children}</blockquote>,
        normal: ({ children }) => <p>{children}</p>,
      },
      list: sharedLists,
      listItem: sharedListItems,
      marks: sharedMarks,
    };

    return {
      block: {
        h1: ({ children }) => <h1>{children}</h1>,
        h2: ({ children, value }) => {
          const id =
            (value?._key && tocIdByBlockKey.get(value._key)) ||
            `section-${fallbackH2Counter++}`;
          return <h2 id={id}>{children}</h2>;
        },
        h3: ({ children }) => <h3>{children}</h3>,
        h4: ({ children }) => <h4>{children}</h4>,
        blockquote: ({ children }) => <blockquote>{children}</blockquote>,
        normal: ({ children }) => <p>{children}</p>,
      },
      list: sharedLists,
      listItem: sharedListItems,
      marks: sharedMarks,
      types: {
        image: ({ value }) => {
          if (!value?.asset) return null;
          let src = '';
          try {
            src = urlFor(value).width(1200).auto('format').url();
          } catch {
            return null;
          }
          return (
            <figure className="my-4">
              <img
                src={src}
                alt={value.alt || post.title}
                className="img-fluid rounded-3"
                loading="lazy"
              />
            </figure>
          );
        },
        richTableBlock: ({ value }) => (
          <RichTableBlockView value={value} cellComponents={tableCellComponents} />
        ),
        richTable: ({ value }) => (
          <RichTableBlockView value={value} cellComponents={tableCellComponents} />
        ),
      },
    };
  }, [post.title, tocIdByBlockKey]);

  useEffect(() => {
    if (tocItems.length === 0) return;

    const headings = document.querySelectorAll('#articleContent h2[id]');
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [tocItems, post.slug]);

  const scrollToHeading = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(id);
    }
  };

  const handleArticleLinkClick = (e: React.MouseEvent<HTMLElement>) => {
    const anchor = (e.target as HTMLElement | null)?.closest('a');
    if (!anchor) return;

    const href = anchor.getAttribute('href') || '';
    let pathname = '';
    if (href.startsWith('https://thrico.com') || href.startsWith('http://thrico.com')) {
      try {
        pathname = new URL(href).pathname;
      } catch {
        return;
      }
    } else if (href.startsWith('/')) {
      pathname = href.split('#')[0].split('?')[0];
    } else {
      return;
    }

    const parts = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    if (parts[0] === 'blog' && parts[1] && setCurrentPage) {
      e.preventDefault();
      setCurrentPage(`blog/${parts[1]}`);
      return;
    }

    if (parts.length === 1 && ROUTE_LOOKUP[parts[0]] && setCurrentPage) {
      e.preventDefault();
      setCurrentPage(ROUTE_LOOKUP[parts[0]]);
      return;
    }

    if (parts[0] === 'events' && parts[1] && setCurrentPage) {
      e.preventDefault();
      setCurrentPage(`event/${parts[1]}`);
      return;
    }

    if (parts[0] === 'solutions' && setCurrentPage) {
      e.preventDefault();
      setCurrentPage(parts[1] ? `solutions/${parts[1]}` : 'solutions');
      return;
    }

    if (parts[0] === 'built-for' && setCurrentPage) {
      e.preventDefault();
      setCurrentPage(parts[1] ? `built-for/${parts[1]}` : 'built-for/d2c-brands');
    }
  };

  const livePostUrl = `https://thrico.com/blog/${post.slug}/`;
  const hasToc = tocItems.length > 0;

  return (
    <div className="resources-page-root">
      <div className="blog-detail-container bottom-space">
        {/* Category Badge */}
        <div className="mb-3">
          <span className="blog-category-badge">{post.categoryName}</span>
        </div>

        {/* Title */}
        <h1 className="blog-hero-title mb-3">{post.title}</h1>

        {/* Excerpt */}
        {post.excerpt && <p className="blog-hero-subtitle mb-4">{post.excerpt}</p>}

        {/* Meta (Author & Published Date) & Share */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-4 mb-4 border-bottom">
          <div className="d-flex align-items-center gap-2 text-muted small fw-medium">
            {post.authorImage && (
              <img
                src={post.authorImage}
                alt={post.authorName || 'Author'}
                width={28}
                height={28}
                style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
              />
            )}
            {post.authorName && <span className="text-dark fw-semibold">{post.authorName}</span>}
            {post.authorName && post.date && <span aria-hidden="true">·</span>}
            {post.date && <span>{post.date}</span>}
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="small fw-bold text-muted">Share:</span>
            <a
              className="btn-share-icon"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(livePostUrl)}`}
              aria-label="Share on X"
            >
              X
            </a>
            <a
              className="btn-share-icon"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(livePostUrl)}`}
              aria-label="Share on LinkedIn"
            >
              in
            </a>
            <button
              type="button"
              id="copyLink"
              className="btn-share-icon border-0"
              title="Copy link"
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href).catch(() => {});
                }
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
            >
              {copied ? '✓' : '🔗'}
            </button>
          </div>
        </div>

        {/* Featured Image */}
        {(post.imageFull || post.image) && (
          <div className="blog-hero-image-wrapper mb-5">
            <img
              src={post.imageFull || post.image || ''}
              alt={post.imageAlt || post.title}
              className="attachment-full size-full wp-post-image"
            />
          </div>
        )}

        <div className="row g-5">
          {/* TOC */}
          {hasToc && (
            <aside className="col-lg-3 d-none d-lg-block blog-sidebar-col">
              <div className="blog-toc-card">
                <div className="blog-toc-header">TABLE OF CONTENTS</div>
                <nav className="blog-toc-nav" id="toc">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`blog-toc-link ${activeSectionId === item.id ? 'active' : ''}`}
                      onClick={(e) => scrollToHeading(e, item.id)}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
                <hr />
                <button
                  type="button"
                  className="btn-back-to-top"
                  id="backTop"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  ↑ Back to top
                </button>
              </div>
            </aside>
          )}

          {/* Rich-Text Body (Sanity Portable Text) */}
          <article
            className={`${hasToc ? 'col-lg-9' : 'col-12'} blog-article-body`}
            id="articleContent"
            onClick={handleArticleLinkClick}
          >
            {post.body && post.body.length > 0 ? (
              <PortableText value={post.body} components={portableTextComponents} />
            ) : (
              <p className="text-muted">No article content available yet.</p>
            )}
          </article>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="mt-5 pt-5">
            <h3 className="fw-bold mb-4">Related Articles</h3>
            <div className="row g-4">
              {relatedPosts.map((rel) => (
                <div key={rel.id || rel.slug} className="col-md-4">
                  <a
                    href={`/blog/${rel.slug}`}
                    className="text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      if (setCurrentPage) setCurrentPage(`blog/${rel.slug}`);
                    }}
                  >
                    <div className="related-article-card">
                      {rel.image && (
                        <img
                          src={rel.image}
                          alt={rel.imageAlt || rel.title}
                          className="related-article-img wp-post-image"
                          loading="lazy"
                        />
                      )}
                      <div className="p-3">
                        <span className="thrico-category d-inline-block mb-2">{rel.categoryName}</span>
                        <h5 className="fw-semibold text-dark mb-1" style={{ fontSize: '15px', lineHeight: 1.4 }}>
                          {rel.title}
                        </h5>
                        <span className="thrico-date">{rel.date}</span>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
