import React from 'react';
import Hero from '../components/Hero';
import VideoSection from '../components/VideoSection';
import TrustedBy from '../components/TrustedBy';
import FlowTabs from '../components/FlowTabs';
import BrandedFeatures from '../components/BrandedFeatures';
import UnifiedPlatform from '../components/UnifiedPlatform';
import GamifiedFlywheel from '../components/GamifiedFlywheel';
import SecurityScale from '../components/SecurityScale';
import Perspectives from '../components/Perspectives';
import CommunityCulture from '../components/CommunityCulture';
import DualMarquee from '../components/DualMarquee';
import DiverseEcosystems from '../components/DiverseEcosystems';

export default function HomePage({ setCurrentPage }) {
  return (
    <>
      <Hero />
      <VideoSection />
      <TrustedBy />
      <FlowTabs />
      <BrandedFeatures setCurrentPage={setCurrentPage} />
      <UnifiedPlatform />
      <GamifiedFlywheel setCurrentPage={setCurrentPage} />
      <SecurityScale setCurrentPage={setCurrentPage} />
      <Perspectives setCurrentPage={setCurrentPage} />
      <CommunityCulture />
      <DualMarquee setCurrentPage={setCurrentPage} />
      <DiverseEcosystems setCurrentPage={setCurrentPage} />
    </>
  );
}
