'use client';

import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import { useAppNavigation } from '../context/NavigationContext';
import type { EventCardItem } from '../sanity/lib/queries';
import '../styles/resources-shared.css';

const EVENTS_PER_PAGE = 8;

interface EventsPageProps {
  events?: EventCardItem[];
  setCurrentPage?: (page?: string) => void;
}

export default function EventsPage({
  events = [],
  setCurrentPage: propSetCurrentPage,
}: EventsPageProps = {}) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  const [currentPageNum, setCurrentPageNum] = useState(1);

  const totalPages = Math.max(1, Math.ceil(events.length / EVENTS_PER_PAGE));
  const safePage = Math.min(currentPageNum, totalPages);

  const visibleEvents = useMemo(() => {
    const start = (safePage - 1) * EVENTS_PER_PAGE;
    return events.slice(start, start + EVENTS_PER_PAGE);
  }, [events, safePage]);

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

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPageNum(next);
    const grid = document.getElementById('thrico-events-posts');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openEvent = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage(`event/${slug}`);
    }
  };

  return (
    <div className="resources-page-root">
      <ResourceHero title={'Where Thriving Communities\nCome Together'} />

      <section className="bottom-space">
        <div className="container">
          <div className="thrico-blog-wrapper">
            {/* Event Cards Grid */}
            <div className="thrico-blog-posts" id="thrico-events-posts">
              {visibleEvents.length > 0 ? (
                visibleEvents.map((ev) => (
                  <div key={ev.id || ev.slug} className="thrico-blog-card">
                    <a
                      href={`/event/${ev.slug}`}
                      className="thrico-card-thumb"
                      onClick={(e) => openEvent(e, ev.slug)}
                    >
                      {ev.image && (
                        <img
                          src={ev.image}
                          alt={ev.imageAlt || ev.title}
                          className="attachment-large size-large wp-post-image"
                          loading="lazy"
                        />
                      )}
                    </a>
                    <div className="thrico-card-content">
                      <span className="thrico-category" />
                      <h3>
                        <a href={`/event/${ev.slug}`} onClick={(e) => openEvent(e, ev.slug)}>
                          {ev.title}
                        </a>
                      </h3>
                      <div className="thrico-meta d-flex flex-column gap-1 mt-2">
                        {ev.shortDate && (
                          <span className="thrico-date d-inline-flex align-items-center gap-1">
                            <Calendar size={14} aria-hidden="true" />
                            <span>{ev.shortDate}</span>
                          </span>
                        )}
                        {ev.venue && (
                          <span
                            className="thrico-venue d-inline-flex align-items-start gap-1"
                            style={{ color: '#64748b', fontSize: '13px' }}
                          >
                            <MapPin size={14} className="flex-shrink-0 mt-1" aria-hidden="true" />
                            <span>{ev.venue}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted text-center py-5 w-100">
                  No published events found yet.
                </p>
              )}
            </div>

            {/* Pagination */}
            {events.length > 0 && (
              <div id="thrico-events-pagination">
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
                    {totalPages > 5 &&
                      visiblePageNumbers[visiblePageNumbers.length - 1] < totalPages && (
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
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
