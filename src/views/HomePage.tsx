'use client';

import React from 'react';
import Hero from '../components/Hero';
import TrustedBy from '../components/TrustedBy';
import FlowTabs from '../components/FlowTabs';
import BrandedFeatures from '../components/BrandedFeatures';
import Customer360Section from '../components/Customer360Section';
import UnifiedPlatform from '../components/UnifiedPlatform';
import EnterpriseGuardrailsSection from '../components/EnterpriseGuardrailsSection';
import GamifiedFlywheel from '../components/GamifiedFlywheel';
import SecurityScale from '../components/SecurityScale';
import Perspectives from '../components/Perspectives';
import CommunityCulture from '../components/CommunityCulture';
import DualMarquee from '../components/DualMarquee';
import DiverseEcosystems from '../components/DiverseEcosystems';
import StackConsolidationSection from '../components/StackConsolidationSection';
import HomePricingSection from '../components/HomePricingSection';
import HomeFaqSection from '../components/HomeFaqSection';
import { useAppNavigation } from '../context/NavigationContext';
import '../styles/home-live-updates.css';

export default function HomePage({ setCurrentPage: propSetCurrentPage }: { setCurrentPage?: (page?: string) => void } = {}) {
  const { setCurrentPage: ctxSetCurrentPage } = useAppNavigation();
  const setCurrentPage = propSetCurrentPage || ctxSetCurrentPage;
  return (
    <>
      <Hero setCurrentPage={setCurrentPage} />
      <TrustedBy />
      <FlowTabs />
      <BrandedFeatures setCurrentPage={setCurrentPage} />
      <Customer360Section setCurrentPage={setCurrentPage} />
      <UnifiedPlatform setCurrentPage={setCurrentPage} />
      <EnterpriseGuardrailsSection />
      <GamifiedFlywheel setCurrentPage={setCurrentPage} />
      <SecurityScale setCurrentPage={setCurrentPage} />
      <Perspectives setCurrentPage={setCurrentPage} />
      <CommunityCulture />
      <DualMarquee setCurrentPage={setCurrentPage} />
      <DiverseEcosystems setCurrentPage={setCurrentPage} />
      <StackConsolidationSection setCurrentPage={setCurrentPage} />
      <HomePricingSection setCurrentPage={setCurrentPage} />
      <HomeFaqSection />
    </>
  );
}
