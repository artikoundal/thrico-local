'use client';

import React from 'react';
import { SOLUTIONS_CATALOG_CARDS, SOLUTIONS_CATALOG_HERO } from '../data/solutionsData';
import { useAppNavigation } from '../context/NavigationContext';
import '../styles/solutions-page.css';

export default function SolutionsPage({ setCurrentPage: propSetCurrentPage }: { setCurrentPage?: (page?: string) => void } = {}) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  const handleNavigate = (e, route) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="solutions-page-root">
      <section id="hero" className="solution-hero top-space pb-4">
        <div className="solution-hero-content">
          <h1 className="hero-title">{SOLUTIONS_CATALOG_HERO.title}</h1>
          <p className="hero-subtitle">{SOLUTIONS_CATALOG_HERO.subtitle}</p>
        </div>
      </section>

      <section className="solutions-grid-section">
        <div className="solutions-grid-container">
          <div className="solutions-catalog-grid">
            {SOLUTIONS_CATALOG_CARDS.map((card) => (
              <div className="solution-grid-card" key={card.slug}>
                <a
                  href={`/${card.route}`}
                  className="solution-card-link-wrapper"
                  aria-label={card.title}
                  onClick={(e) => handleNavigate(e, card.route)}
                >
                  <div
                    className="solution-card-thumb"
                    style={{ backgroundColor: card.bgColor }}
                  >
                    <img src={card.img} alt={card.alt} loading="lazy" />
                  </div>
                </a>
                <div className="solution-card-body">
                  <h3 className="solution-card-title">
                    <a
                      href={`/${card.route}`}
                      onClick={(e) => handleNavigate(e, card.route)}
                    >
                      {card.title}
                    </a>
                  </h3>
                  <p className="solution-card-desc">{card.description}</p>
                  <a
                    className="thrico-btns"
                    href={`/${card.route}`}
                    onClick={(e) => handleNavigate(e, card.route)}
                  >
                    Know More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

