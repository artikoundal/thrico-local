import React, { useEffect, useMemo, useState } from 'react';
import { BLOG_POSTS_META } from '../data/blogPostsMeta';
import '../styles/resources-shared.css';

const ROUTE_LOOKUP = {
  '': 'home',
  pricing: 'pricing',
  'about-us': 'about-us',
  about: 'about-us',
  careers: 'careers',
  career: 'careers',
  'roi-calculator': 'roi-calculator',
  gamification: 'gamification',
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

export default function BlogDetailPage({ slug, setCurrentPage }) {
  const [contentMap, setContentMap] = useState(null);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [copied, setCopied] = useState(false);

  const post = useMemo(
    () => BLOG_POSTS_META.find((p) => p.slug === slug) || BLOG_POSTS_META[0],
    [slug]
  );

  const postContent = contentMap ? contentMap[post.slug] : null;
  const tocItems = useMemo(() => postContent?.toc || [], [postContent]);

  const relatedPosts = useMemo(() => {
    const sameCat = BLOG_POSTS_META.filter(
      (p) => p.slug !== post.slug && p.categorySlug === post.categorySlug
    );
    const others = BLOG_POSTS_META.filter(
      (p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [post]);

  useEffect(() => {
    let cancelled = false;
    import('../data/blogPostsContent').then((mod) => {
      if (!cancelled) {
        setContentMap(mod.BLOG_POSTS_CONTENT);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!postContent || tocItems.length === 0) return;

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
  }, [postContent, tocItems, post.slug]);

  const scrollToHeading = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(id);
    }
  };

  const handleArticleLinkClick = (e) => {
    const anchor = e.target.closest('a');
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
    if (parts[0] === 'blog' && parts[1]) {
      const targetMeta = BLOG_POSTS_META.find((p) => p.slug === parts[1]);
      if (targetMeta && setCurrentPage) {
        e.preventDefault();
        setCurrentPage(`blog/${targetMeta.slug}`);
      }
      return;
    }

    if (parts.length === 1) {
      const targetMeta = BLOG_POSTS_META.find((p) => p.slug === parts[0]);
      if (targetMeta && setCurrentPage) {
        e.preventDefault();
        setCurrentPage(`blog/${targetMeta.slug}`);
        return;
      }
      if (ROUTE_LOOKUP[parts[0]] && setCurrentPage) {
        e.preventDefault();
        setCurrentPage(ROUTE_LOOKUP[parts[0]]);
        return;
      }
    }

    if (parts[0] === 'events' && parts[1] && setCurrentPage) {
      e.preventDefault();
      setCurrentPage(`event/${parts[1]}`);
    }
  };

  const livePostUrl = `https://thrico.com/blog/${post.slug}/`;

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

        {/* Meta & Share */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-4 mb-4 border-bottom">
          <div className="text-muted small fw-medium">{post.date}</div>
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
              src={post.imageFull || post.image}
              alt={post.imageAlt || post.title}
              className="attachment-full size-full wp-post-image"
            />
          </div>
        )}

        <div className="row g-5">
          {/* TOC */}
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

          {/* Content */}
          <article
            className="col-lg-9 blog-article-body"
            id="articleContent"
            onClick={handleArticleLinkClick}
          >
            {postContent ? (
              <div dangerouslySetInnerHTML={{ __html: postContent.html }} />
            ) : (
              <p className="text-muted">Loading article...</p>
            )}
          </article>
        </div>

        {/* Related Articles */}
        <div className="mt-5 pt-5">
          <h3 className="fw-bold mb-4">Related Articles</h3>
          <div className="row g-4">
            {relatedPosts.map((rel) => (
              <div key={rel.slug} className="col-md-4">
                <a
                  href={`#blog/${rel.slug}`}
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
      </div>
    </div>
  );
}
