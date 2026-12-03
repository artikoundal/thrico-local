'use client';

import React, { useState } from 'react';
import { VideoOff } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import { INSIGHTS_GROUPS, INSIGHTS_TABS } from '../data/insightsData';
import '../styles/resources-shared.css';
import '../styles/insights-page.css';

const PLAY_ICON_URL = 'https://thrico.com/wp-content/uploads/2026/07/play-icon.svg';

export default function InsightsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [playingVideoKey, setPlayingVideoKey] = useState(null);

  const visibleGroups =
    activeFilter === 'all'
      ? INSIGHTS_GROUPS
      : INSIGHTS_GROUPS.filter((g) => g.category === activeFilter);

  const handleTabChange = (tabId) => {
    setPlayingVideoKey(null);
    setActiveFilter(tabId);
  };

  return (
    <div className="resources-page-root page-template-videos">
      <ResourceHero title="Perspectives on Building Thriving Communities" bottomSpace={false} />

      <div className="container bottom-space">
        {/* Filter Tabs */}
        <div className="video-filter-tabs-wrapper">
          <div className="video-tabs-nav" role="tablist" aria-label="Video categories">
            {INSIGHTS_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`video-tab-btn ${activeFilter === tab.id ? 'active' : ''}`}
                onClick={() => handleTabChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Video Categories Grid */}
        <div className="videos-grid-container">
          {visibleGroups.length > 0 ? (
            visibleGroups.map((group) => (
              <section
                key={group.category}
                className="video-category-section"
                data-category={group.category}
                id={`section-${group.category}`}
              >
                <div className="video-category-header">
                  <div className="video-category-header-inner">
                    <h2 className="video-category-title">{group.title}</h2>
                    <span className="video-category-count">{group.countLabel}</span>
                  </div>
                </div>

                <div className={group.gridType === 'shorts' ? 'shorts-videos-grid' : 'regular-videos-grid'}>
                  {group.videos.map((video, idx) => {
                    const key = `${group.category}-${video.videoId}-${idx}`;
                    const isPlaying = playingVideoKey === key;

                    return (
                      <div
                        key={key}
                        className={`video-grid-item ${group.gridType === 'shorts' ? 'is-short-format' : ''}`}
                      >
                        <div className="video-card-box">
                          <div
                            className="video-frame-container"
                            role="button"
                            tabIndex={0}
                            aria-label={`Play ${video.title}`}
                            onClick={() => {
                              if (!isPlaying) setPlayingVideoKey(key);
                            }}
                            onKeyDown={(e) => {
                              if ((e.key === 'Enter' || e.key === ' ') && !isPlaying) {
                                e.preventDefault();
                                setPlayingVideoKey(key);
                              }
                            }}
                          >
                            {isPlaying ? (
                              <iframe
                                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.videoId)}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1`}
                                title={video.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                              />
                            ) : (
                              <div className="video-thumbnail-wrapper">
                                <img
                                  src={video.thumb}
                                  alt={video.title}
                                  className="cover-img"
                                  loading="lazy"
                                  onError={(e) => {
                                    if (!e.currentTarget.dataset.tried) {
                                      e.currentTarget.dataset.tried = '1';
                                      e.currentTarget.src = `https://i.ytimg.com/vi/${video.videoId}/mqdefault.jpg`;
                                    }
                                  }}
                                />
                                <img src={PLAY_ICON_URL} alt="Play Video" className="play-button" loading="lazy" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          ) : (
            <div className="no-videos-alert text-center">
              <VideoOff size={36} className="text-muted mb-2" aria-hidden="true" />
              <p className="mb-0 text-muted">No videos available in this category yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

