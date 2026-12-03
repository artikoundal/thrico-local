'use client';

import React, { useMemo, useState } from 'react';
import ResourceHero from '../components/ResourceHero';
import { PODCAST_CATEGORIES, PODCAST_EPISODES } from '../data/podcastsData';
import '../styles/resources-shared.css';

function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#dc2626" aria-hidden="true">
      <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.12C19.528 3.56 12 3.56 12 3.56s-7.528 0-9.391.506A2.994 2.994 0 0 0 .502 6.186 31.34 31.34 0 0 0 0 12a31.34 31.34 0 0 0 .502 5.814 2.994 2.994 0 0 0 2.107 2.12C4.472 20.44 12 20.44 12 20.44s7.528 0 9.391-.506a2.994 2.994 0 0 0 2.107-2.12A31.34 31.34 0 0 0 24 12a31.34 31.34 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function PodcastsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const displayList = useMemo(() => {
    if (!activeCategory || activeCategory === 'All') {
      return PODCAST_EPISODES;
    }
    const filtered = PODCAST_EPISODES.filter((item) => item.categories.includes(activeCategory));
    return filtered.length > 0 ? filtered : PODCAST_EPISODES;
  }, [activeCategory]);

  return (
    <div className="resources-page-root">
      <ResourceHero title="Thriving Communities Podcast" />

      <div className="container bottom-space">
        {/* Category Pill Filter Bar */}
        <div
          className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-5"
          id="podcastPillContainer"
        >
          {PODCAST_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Podcast Episode Rows Stack */}
        <div id="podcastListContainer">
          {displayList.map((item) => (
            <div
              key={item.id}
              className="podcast-card-row d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 shadow-sm"
            >
              {/* Left: Speaker Profile Info */}
              <div className="d-flex align-items-center gap-3 flex-grow-1">
                <div className="podcast-avatar-ring">
                  <img src={item.avatar} alt={item.speakerName} className="podcast-avatar-img" />
                </div>
                <div className="overflow-hidden me-2">
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="podcast-speaker-name"
                  >
                    {item.speakerName}
                  </a>
                  <div className="podcast-speaker-role">{item.role}</div>
                  <div className="podcast-speaker-company">{item.company}</div>
                  <div className="podcast-speaker-tagline text-truncate" style={{ maxWidth: '340px' }}>
                    {item.tagline}
                  </div>
                </div>
                <div className="podcast-divider d-none d-lg-block" />
              </div>

              {/* Middle: Spotify Embedded Iframe */}
              <div className="spotify-embed-container my-2 my-md-0">
                <iframe
                  className="spotify-embed-iframe"
                  src={item.spotifyEmbedUrl}
                  title={item.episodeTitle}
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
              </div>

              {/* Right: Watch Episode Button */}
              <div className="ms-md-2 text-md-end">
                <a
                  href={item.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-watch-episode shadow-sm"
                >
                  <YoutubeIcon />
                  <span>Watch Episode</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center my-4">
          <a
            href="https://thrivingcommunities.in/podcast/"
            target="_blank"
            rel="noopener noreferrer"
            className="thrico-btns"
            id="viewMoreBtn"
          >
            View More
          </a>
        </div>
      </div>
    </div>
  );
}
