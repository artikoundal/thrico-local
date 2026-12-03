'use client';

import React, { useState, useEffect } from 'react';
import playIcon from '../assets/play-icon.svg';

export default function VideoSection() {
  const [videoSrc, setVideoSrc] = useState('');

  useEffect(() => {
    const modalEl = document.getElementById('videoModal');
    if (!modalEl) return;

    const handleShow = () => {
      setVideoSrc('https://www.youtube.com/embed/hACp1TCW4ZM?autoplay=1&rel=0&enablejsapi=1');
    };

    const handleHidden = () => {
      setVideoSrc('');
    };

    modalEl.addEventListener('show.bs.modal', handleShow);
    modalEl.addEventListener('hidden.bs.modal', handleHidden);

    return () => {
      modalEl.removeEventListener('show.bs.modal', handleShow);
      modalEl.removeEventListener('hidden.bs.modal', handleHidden);
    };
  }, []);

  return (
    <>
      <section className="video-section main-space" id="video-sec">
        <div className="container">
          <div 
            className="video-thumbnail-wrapper" 
            data-bs-toggle="modal" 
            data-bs-target="#videoModal"
            role="button"
            tabIndex={0}
            aria-label="Play video"
            style={{ cursor: 'pointer' }}
          >
            <img 
              src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23125905/gamified-video-banner-scaled.webp"
              alt="Video Cover" 
              className="cover-img"
              loading="lazy"
            />
            <img 
              src={typeof playIcon === 'string' ? playIcon : playIcon.src} 
              alt="Play Video"
              className="play-button"
            />
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal (Bootstrap 5) */}
      <div 
        className="modal fade" 
        id="videoModal" 
        tabIndex={-1} 
        aria-labelledby="videoModalLabel" 
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content bg-transparent border-0">
            <div className="modal-header border-0 pb-2 px-0 text-end">
              <button 
                type="button" 
                className="btn-close btn-close-white ms-auto" 
                data-bs-dismiss="modal"
                aria-label="Close" 
                style={{ opacity: 1 }}
              />
            </div>
            <div className="modal-body p-0 shadow-lg rounded overflow-hidden bg-dark">
              <div className="ratio ratio-16x9">
                <iframe 
                  id="videoPlayer" 
                  src={videoSrc}
                  data-src="https://www.youtube.com/embed/hACp1TCW4ZM?autoplay=1&rel=0&enablejsapi=1" 
                  title="Thrico Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 0, borderRadius: 'inherit' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
