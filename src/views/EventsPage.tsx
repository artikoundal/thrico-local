'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import { EVENTS_DATA } from '../data/eventsData';
import { useAppNavigation } from '../context/NavigationContext';
import '../styles/resources-shared.css';

export default function EventsPage({ setCurrentPage: propSetCurrentPage }: { setCurrentPage?: (page?: string) => void } = {}) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  const openEvent = (e, slug) => {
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
              {EVENTS_DATA.map((ev) => (
                <div key={ev.slug} className="thrico-blog-card">
                  <a
                    href={`/event/${ev.slug}`}
                    className="thrico-card-thumb"
                    onClick={(e) => openEvent(e, ev.slug)}
                  >
                    <img
                      src={ev.image}
                      alt={ev.imageAlt || ev.title}
                      className="attachment-large size-large wp-post-image"
                      loading="lazy"
                    />
                  </a>
                  <div className="thrico-card-content">
                    <span className="thrico-category" />
                    <h3>
                      <a href={`/event/${ev.slug}`} onClick={(e) => openEvent(e, ev.slug)}>
                        {ev.title}
                      </a>
                    </h3>
                    <div className="thrico-meta d-flex flex-column gap-1 mt-2">
                      <span className="thrico-date d-inline-flex align-items-center gap-1">
                        <Calendar size={14} aria-hidden="true" />
                        <span>{ev.shortDate}</span>
                      </span>
                      <span
                        className="thrico-venue d-inline-flex align-items-start gap-1"
                        style={{ color: '#64748b', fontSize: '13px' }}
                      >
                        <MapPin size={14} className="flex-shrink-0 mt-1" aria-hidden="true" />
                        <span>{ev.venue}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination (matches live single-page state) */}
            <div id="thrico-events-pagination">
              <div className="thrico-pagination">
                <button type="button" className="thrico-nav-btn thrico-prev" disabled>
                  <ArrowLeft size={16} aria-hidden="true" />
                  <span>Newer</span>
                </button>
                <div className="thrico-page-numbers">
                  <button type="button" className="thrico-page-btn active">
                    1
                  </button>
                </div>
                <button type="button" className="thrico-nav-btn thrico-next" disabled>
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

