'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, X, ZoomIn } from 'lucide-react';
import { EVENTS_DATA } from '../data/eventsData';
import { useAppNavigation } from '../context/NavigationContext';
import '../styles/resources-shared.css';

export default function EventDetailPage({ slug, setCurrentPage: propSetCurrentPage }: { slug?: string; setCurrentPage?: (page?: string) => void } = {}) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const event = useMemo(
    () => EVENTS_DATA.find((e) => e.slug === slug) || EVENTS_DATA[0],
    [slug]
  );

  const relatedEvents = useMemo(
    () => EVENTS_DATA.filter((e) => e.slug !== event.slug).slice(0, 3),
    [event.slug]
  );

  const gallery = event.gallery || [];
  const isLightboxOpen = lightboxIndex !== null && gallery.length > 0;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevImage = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || gallery.length === 0) return null;
      return (prev - 1 + gallery.length) % gallery.length;
    });
  }, [gallery.length]);

  const showNextImage = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || gallery.length === 0) return null;
      return (prev + 1) % gallery.length;
    });
  }, [gallery.length]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  useEffect(() => {
    if (!isLightboxOpen) {
      document.body.classList.remove('event-lightbox-open');
      return undefined;
    }

    document.body.classList.add('event-lightbox-open');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrevImage();
      else if (e.key === 'ArrowRight') showNextImage();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('event-lightbox-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, showPrevImage, showNextImage]);

  const liveEventUrl = `https://thrico.com/events/${event.slug}/`;
  const activePhoto = isLightboxOpen ? gallery[lightboxIndex] : null;

  const stripHtml = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  return (
    <div className="resources-page-root">
      <div className="blog-detail-container bottom-space">
        {/* Title */}
        <h1 className="blog-hero-title mb-3">{event.title}</h1>

        {/* Event Date & Venue Bar */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-3 mb-4 border-bottom">
          <div className="d-flex flex-wrap align-items-center gap-4 text-muted fw-semibold">
            {event.fullDate && (
              <div className="d-flex align-items-center gap-2">
                <Calendar size={18} aria-hidden="true" />
                <span>{event.fullDate}</span>
              </div>
            )}
            {event.venue && (
              <div className="d-flex align-items-center gap-2">
                <MapPin size={18} aria-hidden="true" />
                <span>{event.venue}</span>
              </div>
            )}
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="small fw-bold text-muted">Share:</span>
            <a
              className="btn-share-icon"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(liveEventUrl)}`}
              aria-label="Share on X"
            >
              X
            </a>
            <a
              className="btn-share-icon"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(liveEventUrl)}`}
              aria-label="Share on LinkedIn"
            >
              in
            </a>
          </div>
        </div>

        {/* Featured Image */}
        {event.image && (
          <div className="blog-hero-image-wrapper mb-5">
            <img
              src={event.image}
              alt={event.imageAlt || event.title}
              className="img-fluid rounded w-100 wp-post-image"
            />
          </div>
        )}

        <div className="row">
          <article className="col-12 blog-article-body" id="articleContent">
            {/* Event Description */}
            {event.descriptionHtml && (
              <div
                className="event-description mb-5"
                dangerouslySetInnerHTML={{ __html: event.descriptionHtml }}
              />
            )}

            {/* Event Video */}
            {event.videoEmbedUrl && (
              <div className="event-video-section mb-5">
                <div className="event-video-wrapper ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
                  <iframe
                    src={event.videoEmbedUrl}
                    title={event.videoTitle || event.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            )}

            {/* Photo Gallery */}
            {gallery.length > 0 && (
              <div className="event-gallery-section mb-5">
                <h3 className="fw-bold mb-4">Event Gallery</h3>
                <div className="event-gallery-grid">
                  {gallery.map((photo, index) => (
                    <div
                      key={`${photo.src}-${index}`}
                      className="event-gallery-item"
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${photo.alt || `photo ${index + 1}`}`}
                      onClick={() => setLightboxIndex(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setLightboxIndex(index);
                        }
                      }}
                    >
                      <div className="event-gallery-card">
                        <img
                          src={photo.src}
                          alt={photo.alt || event.title}
                          className="event-gallery-img"
                          loading="lazy"
                        />
                        <div className="event-gallery-overlay">
                          <div className="event-gallery-zoom-icon">
                            <ZoomIn size={22} aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>

        {/* More Events */}
        <div className="mt-5 pt-5 border-top">
          <h3 className="fw-bold mb-4">More Events</h3>
          <div className="row g-4">
            {relatedEvents.map((rel) => {
              const snippet = stripHtml(rel.descriptionHtml);
              const shortText = snippet.length > 105 ? `${snippet.slice(0, 105)}...` : snippet;
              return (
                <div key={rel.slug} className="col-md-4">
                  <a
                    href={`/event/${rel.slug}`}
                    className="text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      if (setCurrentPage) setCurrentPage(`event/${rel.slug}`);
                    }}
                  >
                    <div className="related-article-card">
                      <img
                        src={rel.image}
                        alt={rel.imageAlt || rel.title}
                        className="related-article-img wp-post-image"
                        loading="lazy"
                      />
                      <div className="p-3">
                        <h6 className="fw-bold text-dark mt-2">{rel.title}</h6>
                        <p className="small text-muted mb-0">{shortText}</p>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && activePhoto && (
        <div className="event-lightbox active" role="dialog" aria-modal="true" aria-label="Event photo viewer">
          <div className="event-lightbox-backdrop" onClick={closeLightbox} />
          <div className="event-lightbox-header">
            <div className="event-lightbox-counter">
              {lightboxIndex + 1} / {gallery.length}
            </div>
            <button
              type="button"
              className="event-lightbox-btn event-lightbox-close"
              aria-label="Close gallery"
              onClick={closeLightbox}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="event-lightbox-body" onClick={closeLightbox}>
            <button
              type="button"
              className="event-lightbox-btn event-lightbox-nav event-lightbox-prev"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                showPrevImage();
              }}
            >
              <ChevronLeft size={26} aria-hidden="true" />
            </button>

            <div className="event-lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt || event.title}
                className="event-lightbox-img"
              />
            </div>

            <button
              type="button"
              className="event-lightbox-btn event-lightbox-nav event-lightbox-next"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                showNextImage();
              }}
            >
              <ChevronRight size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

