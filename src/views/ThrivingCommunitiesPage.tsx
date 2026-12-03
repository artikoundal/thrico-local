'use client';

import React, { useMemo, useState } from 'react';
import { Inbox, Search, XCircle } from 'lucide-react';
import ResourceHero from '../components/ResourceHero';
import {
  COMMUNITIES_DATA,
  COMMUNITY_CATEGORIES,
  COMMUNITY_INDUSTRIES,
  COMMUNITY_LOCATIONS,
} from '../data/communitiesData';
import '../styles/resources-shared.css';

export default function ThrivingCommunitiesPage() {
  const [category, setCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [industry, setIndustry] = useState('all');
  const [location, setLocation] = useState('all');
  const [sortBy, setSortBy] = useState('trending');

  const resetFilters = () => {
    setCategory('all');
    setSearchQuery('');
    setIndustry('all');
    setLocation('all');
    setSortBy('trending');
  };

  const filteredCommunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = COMMUNITIES_DATA.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (industry !== 'all' && item.industry !== industry) return false;
      if (location !== 'all' && item.location !== location) return false;
      if (q) {
        const hay = `${item.name} ${item.location} ${item.description} ${item.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'members') return b.rawMetrics.members - a.rawMetrics.members;
      if (sortBy === 'events') return b.rawMetrics.events - a.rawMetrics.events;
      if (sortBy === 'jobs') return b.rawMetrics.jobs - a.rawMetrics.jobs;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return b.trendingScore - a.trendingScore;
    });
  }, [category, searchQuery, industry, location, sortBy]);

  const activeTags = [];
  if (category !== 'all') activeTags.push(`Category: ${category}`);
  if (searchQuery.trim() !== '') activeTags.push(`Query: "${searchQuery.trim()}"`);
  if (location !== 'all') activeTags.push(`Location: ${location}`);
  if (industry !== 'all') activeTags.push(`Industry: ${industry}`);

  return (
    <div className="resources-page-root">
      <ResourceHero title="Discover Thriving communities" />

      <div className="container bottom-space">
        {/* Search & Filter Control Bar */}
        <div className="mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-center gap-2 mb-3">
            <div className="position-relative flex-grow-1" style={{ maxWidth: '400px', minWidth: '270px' }}>
              <Search
                size={16}
                className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                id="searchInput"
                className="form-control filter-search-input ps-5 pe-4"
                placeholder="Search by name, industry, tag..."
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              id="industrySelect"
              className="form-select filter-select px-3"
              style={{ width: 'auto', minWidth: '150px' }}
              aria-label="Filter by industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              {COMMUNITY_INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind === 'all' ? 'All industries' : ind}
                </option>
              ))}
            </select>

            <select
              id="locationSelect"
              className="form-select filter-select px-3"
              style={{ width: 'auto', minWidth: '150px' }}
              aria-label="Filter by location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              {COMMUNITY_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'all' ? 'All locations' : loc}
                </option>
              ))}
            </select>

            <select
              id="sortSelect"
              className="form-select filter-select px-3"
              style={{ width: 'auto', minWidth: '150px' }}
              aria-label="Sort communities"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="trending">Sort: Trending</option>
              <option value="members">Sort: Members</option>
              <option value="events">Sort: Events</option>
              <option value="jobs">Sort: Jobs</option>
              <option value="name">Sort: Name (A-Z)</option>
            </select>
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-center gap-2" id="pillContainer">
            {COMMUNITY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Bar */}
        {activeTags.length > 0 && (
          <div
            id="activeFilterBar"
            className="bg-white border rounded-3 p-2 px-3 mb-4 d-flex align-items-center justify-content-between"
          >
            <div className="d-flex align-items-center flex-wrap gap-2">
              {activeTags.map((tag) => (
                <span key={tag} className="badge bg-light text-dark border rounded-pill px-3 py-1 fw-semibold">
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-link text-danger text-decoration-none btn-sm fw-semibold p-0 d-inline-flex align-items-center gap-1"
              onClick={resetFilters}
            >
              <XCircle size={14} aria-hidden="true" />
              Reset Filters
            </button>
          </div>
        )}

        {/* Community Cards Grid or Empty State */}
        {filteredCommunities.length > 0 ? (
          <div className="row g-4" id="communityGrid">
            {filteredCommunities.map((item) => (
              <div key={item.id} className="col-12 col-md-6 col-lg-4">
                <div className="card community-card h-100 d-flex flex-column">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <div className="avatar-box">
                      <img src={item.logo} alt={item.name} className="community-logo" />
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex align-items-center flex-wrap gap-1">
                        <h5 className="card-title-text mb-0">{item.name}</h5>
                        <span className="card-pill-badge">{item.badge}</span>
                      </div>
                      <p className="card-subtitle-text mb-0">{item.subtitle}</p>
                    </div>
                  </div>
                  <p className="card-desc-text">{item.description}</p>
                  <div className="mt-auto pt-3">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="visit-community-btn"
                    >
                      Join Community
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div id="emptyState" className="text-center py-5 bg-white border rounded-4 shadow-sm my-4">
            <Inbox size={48} className="text-muted mb-3" aria-hidden="true" />
            <h3 className="fw-bold text-dark mb-2">No Data Found</h3>
            <p className="text-muted mx-auto mb-3" style={{ maxWidth: '380px' }}>
              There is no community matching your current search or filter settings.
            </p>
            <button type="button" className="thrico-btns" onClick={resetFilters}>
              Reset Search &amp; Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

