'use client';

import { useEffect, useRef } from 'react';
import { BUILT_FOR_PAGES } from '../data/builtForData';
import BuiltForHeroSection from '../components/built-for/BuiltForHeroSection';
import BuiltForFlywheel from '../components/built-for/BuiltForFlywheel';
import BuiltForDiagramSection from '../components/built-for/BuiltForDiagramSection';
import BuiltForAudienceShowcase from '../components/built-for/BuiltForAudienceShowcase';
import BuiltForOutcomesSection from '../components/built-for/BuiltForOutcomesSection';
import BuiltForBrandedCommunity from '../components/built-for/BuiltForBrandedCommunity';
import BuiltForRoiCalculator from '../components/built-for/BuiltForRoiCalculator';
import CalendlyDemoSection from '../components/built-for/CalendlyDemoSection';
import BuiltForFaqSection from '../components/built-for/BuiltForFaqSection';
import {
  CreatorMonetizationSection,
  D2CFlowDiagramSection,
  EcommerceIntegrationSection,
  EnterpriseIntegrationsSection,
  EnterprisePlugPlaySection,
  EnterpriseReadySection,
  AssociationsLifecycleSection,
} from '../components/built-for/BuiltForSpecialSections';
import { useAppNavigation } from '../context/NavigationContext';
import '../styles/built-for-pages.css';

/**
 * Shared Built For landing page renderer across all 6 audience slugs:
 * d2c-brands, academia, enterprise, creators, associations, community-builders.
 */
export default function BuiltForPage({ slug = 'd2c-brands', setCurrentPage: propSetCurrentPage }: { slug?: string; setCurrentPage?: (page?: string) => void } = {}) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  const rootRef = useRef(null);
  const pageData = BUILT_FOR_PAGES[slug] || BUILT_FOR_PAGES['d2c-brands'];

  // Animate full-bleed dark bands (`--home-brain-bleed`) gently on scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const updateBleed = () => {
      const bands = root.querySelectorAll('.ai-feature-wrapper');
      const vh = window.innerHeight || 800;
      bands.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerDist = Math.abs(rect.top + rect.height / 2 - vh / 2);
        const progress = Math.max(0.45, Math.min(1, 1 - centerDist / (vh * 1.4)));
        el.style.setProperty('--home-brain-bleed', progress.toFixed(3));
      });
    };

    updateBleed();
    window.addEventListener('scroll', updateBleed, { passive: true });
    window.addEventListener('resize', updateBleed);
    return () => {
      window.removeEventListener('scroll', updateBleed);
      window.removeEventListener('resize', updateBleed);
    };
  }, [slug]);

  const scrollToDemo = () => {
    const el = document.getElementById('built-for-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (setCurrentPage) {
      setCurrentPage('contact-us');
    }
  };

  return (
    <div
      ref={rootRef}
      key={slug}
      className={`built-for-page-root builtfor-${slug}${pageData.pageTemplateClass ? ` ${pageData.pageTemplateClass}` : ''}`}
    >
      {/* 1. Hero Flow */}
      <BuiltForHeroSection hero={pageData.hero} onBookDemoClick={scrollToDemo} />

      {/* 2. Community Flywheel + D2C Illustration Flow */}
      <BuiltForFlywheel
        flywheel={pageData.flywheel}
        hasBottomSpace={Boolean(pageData.hasD2cFlowDiagram)}
      />
      {pageData.hasD2cFlowDiagram && <D2CFlowDiagramSection />}

      {/* 3. Gamified Community Infrastructure 9-Node Diagram */}
      <BuiltForDiagramSection diagram={pageData.diagram} />

      {/* 4. Enterprise Infrastructure, Plug & Play Architecture & Integrations */}
      {pageData.enterpriseSpecial && (
        <>
          <EnterpriseReadySection
            data={pageData.enterpriseSpecial.ready}
            setCurrentPage={setCurrentPage}
          />
          <EnterprisePlugPlaySection />
          <EnterpriseIntegrationsSection
            data={pageData.enterpriseSpecial.integrations}
            onBookDemoClick={scrollToDemo}
          />
        </>
      )}

      {/* 5. Audience Community 3D iPhone Showcase */}
      <BuiltForAudienceShowcase
        audience={pageData.audience}
        spacingClass={pageData.enterpriseSpecial ? 'top-space' : 'bottom-space'}
      />

      {/* 6. Audience-specific mid sections (Creators Monetization / Associations Lifecycle) */}
      {pageData.creatorsMonetization && (
        <CreatorMonetizationSection data={pageData.creatorsMonetization} />
      )}
      {pageData.associationsLifecycle && (
        <AssociationsLifecycleSection data={pageData.associationsLifecycle} />
      )}

      {/* 7. Your Branded Community + Outcomes (D2C places Branded Community BEFORE Outcomes) */}
      {pageData.brandedCommunityBeforeOutcomes ? (
        <>
          <BuiltForBrandedCommunity />
          <BuiltForOutcomesSection
            outcomes={pageData.outcomes}
            onBookDemoClick={scrollToDemo}
            hasTopSpace
          />
        </>
      ) : (
        <>
          <BuiltForOutcomesSection
            outcomes={pageData.outcomes}
            onBookDemoClick={scrollToDemo}
            hasTopSpace={Boolean(pageData.associationsLifecycle || pageData.enterpriseSpecial)}
          />
          <BuiltForBrandedCommunity />
        </>
      )}

      {/* 8. D2C E-commerce Integration */}
      {pageData.d2cEcommerce && (
        <EcommerceIntegrationSection data={pageData.d2cEcommerce} />
      )}

      {/* 9. Interactive ROI Calculator */}
      <BuiltForRoiCalculator slug={slug} roi={pageData.roi} />

      {/* 10. Book A Demo (Calendly Widget) */}
      <CalendlyDemoSection
        title={pageData.calendly.title}
        url={pageData.calendly.url}
      />

      {/* 11. Frequently Asked Questions */}
      <BuiltForFaqSection faqs={pageData.faqs} />
    </div>
  );
}

