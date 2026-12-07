/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import {
  RateCardModal,
  ResourceBrowserModal,
  WorkDetailModal,
} from './components/InteractiveModals';
import { Navbar } from './components/Navbar';
import { CommunityPage } from './pages/CommunityPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ImpactPage } from './pages/ImpactPage';
import { ProductsPage } from './pages/ProductsPage';
import { StudioPage } from './pages/StudioPage';
import {
  InquiryTrack,
  PageRoute,
  ResourceCatalogKey,
  WorkProject,
} from './types';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'studio',
  'products',
  'impact',
  'community',
  'contact',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [selectedWork, setSelectedWork] = useState<WorkProject | null>(null);
  const [rateCardOpen, setRateCardOpen] = useState(false);
  const [activeResourceKey, setActiveResourceKey] =
    useState<ResourceCatalogKey | null>(null);
  const [inquiryTrack, setInquiryTrack] = useState<InquiryTrack>('quote');
  const [inquiryContext, setInquiryContext] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_ROUTES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartInquiry = (track: InquiryTrack, contextLabel: string) => {
    setInquiryTrack(track);
    setInquiryContext(contextLabel);
    navigate('contact');
    setTimeout(() => {
      const el = document.getElementById('inquiry-form');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFB] text-[#141118]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectWork={(project) => setSelectedWork(project)}
          />
        )}
        {currentPage === 'studio' && (
          <StudioPage
            onNavigate={navigate}
            onStartInquiry={handleStartInquiry}
          />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            onNavigate={navigate}
            onStartInquiry={handleStartInquiry}
            onBrowseResource={(key) => setActiveResourceKey(key)}
          />
        )}
        {currentPage === 'impact' && (
          <ImpactPage
            onNavigate={navigate}
            onStartInquiry={handleStartInquiry}
          />
        )}
        {currentPage === 'community' && (
          <CommunityPage
            onNavigate={navigate}
            onStartInquiry={handleStartInquiry}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            initialTrack={inquiryTrack}
            initialContext={inquiryContext}
            onOpenRateCard={() => setRateCardOpen(true)}
            onBrowseResource={(key) => setActiveResourceKey(key)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenRateCard={() => setRateCardOpen(true)}
      />

      <WorkDetailModal
        project={selectedWork}
        onClose={() => setSelectedWork(null)}
        onStartProject={handleStartInquiry}
      />

      <RateCardModal
        open={rateCardOpen}
        onClose={() => setRateCardOpen(false)}
        onRequestQuote={handleStartInquiry}
      />

      <ResourceBrowserModal
        resourceKey={activeResourceKey}
        onClose={() => setActiveResourceKey(null)}
        onRequestCustom={handleStartInquiry}
      />
    </div>
  );
}
