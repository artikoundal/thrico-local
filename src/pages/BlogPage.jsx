import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import { BLOG_CATEGORIES, BLOG_POSTS_META } from '../data/blogPostsMeta';
import '../styles/resources-shared.css';

const POSTS_PER_PAGE = 8;

export default function BlogPage({ setCurrentPage }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPageNum, setCurrentPageNum] = useState(1);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'all') return BLOG_POSTS_META;
    return BLOG_POSTS_META.filter(
      (post) => post.categorySlug === activeCategory || post.categorySlugs?.includes(activeCategory)
    );
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPageNum, totalPages);

  const visiblePosts = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, safePage]);

  const handleCategoryChange = (slug) => {
    setActiveCategory(slug);
    setCurrentPageNum(1);
  };

  const goToPage = (page) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPageNum(next);
    const grid = document.getElementById('thrico-blog-posts');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openPost = (e, slug) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage(`blog/${slug}`);
    }
  };

  // Compute compact page window matching live pagination (up to 5 visible numbers)
  const visiblePageNumbers = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    let start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, start + 4);
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [totalPages, safePage]);

  return (
    <div className="resources-page-root">
      <ResourceHero title="Field notes on building communities that thrive." />

      <section className="bottom-space">
        <div className="container">
          <div className="thrico-blog-wrapper">
            {/* Category Tabs */}
            <div className="thrico-blog-tabs-outer">
              <div className="thrico-blog-tabs">
                {BLOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    className={`thrico-tab ${activeCategory === cat.slug ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat.slug)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Posts Grid */}
            <div className="thrico-blog-posts" id="thrico-blog-posts">
              {visiblePosts.map((post) => (
                <div key={post.slug} className="thrico-blog-card">
                  <a
                    href={`#blog/${post.slug}`}
                    className="thrico-card-thumb"
                    onClick={(e) => openPost(e, post.slug)}
                  >
                    {post.image && (
                      <img
                        src={post.image}
                        alt={post.imageAlt || post.title}
                        className="attachment-large size-large wp-post-image"
                        loading="lazy"
                      />
                    )}
                  </a>
                  <div className="thrico-card-content">
                    <span className="thrico-category">{post.categoryName}</span>
                    <h3>
                      <a href={`#blog/${post.slug}`} onClick={(e) => openPost(e, post.slug)}>
                        {post.title}
                      </a>
                    </h3>
                    <div className="thrico-meta">
                      <span className="thrico-date">{post.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div id="thrico-blog-pagination">
              <div className="thrico-pagination">
                <button
                  type="button"
                  className="thrico-nav-btn thrico-prev"
                  disabled={safePage <= 1}
                  onClick={() => goToPage(safePage - 1)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Newer</span>
                </button>

                <div className="thrico-page-numbers">
                  {visiblePageNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`thrico-page-btn ${safePage === num ? 'active' : ''}`}
                      onClick={() => goToPage(num)}
                    >
                      {num}
                    </button>
                  ))}
                  {totalPages > 5 && visiblePageNumbers[visiblePageNumbers.length - 1] < totalPages && (
                    <span className="thrico-page-ellipsis">&hellip; of {totalPages}</span>
                  )}
                </div>

                <button
                  type="button"
                  className="thrico-nav-btn thrico-next"
                  disabled={safePage >= totalPages}
                  onClick={() => goToPage(safePage + 1)}
                >
                  <span>Older</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

