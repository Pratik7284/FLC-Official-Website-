import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/layout/SiteHeader';
import HalftoneWordmarkFooter from './components/ui/halftone-wordmark-footer';
import { COMPANY } from './content/company';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import WorkPage from './pages/WorkPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#0B0E0C] text-[#F7F6F2]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#4B9347] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            {/* Friendly route aliases */}
            <Route
              path="/services/television"
              element={<Navigate to="/services/television-broadcast" replace />}
            />
            <Route
              path="/services/radio"
              element={<Navigate to="/services/radio-podcasts" replace />}
            />
            <Route
              path="/services/print-media"
              element={<Navigate to="/services/print-publishing" replace />}
            />
            <Route
              path="/services/digital-media"
              element={<Navigate to="/services/digital-social" replace />}
            />
            <Route
              path="/services/integrated-media-solutions"
              element={<Navigate to="/services/integrated-campaigns" replace />}
            />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/portfolio" element={<Navigate to="/work" replace />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <HalftoneWordmarkFooter
          wordmark="four leaf clover"
          label="FOUR LEAF CLOVER MEDIA SOLUTIONS LLP"
          meta="Educate, Empower, Engage"
          background="#0c0c0b"
          ink="#e9e4da"
          warm="#5AA855"
          preset="night"
          dotGap={6}
          radius={80}
          crop={0.2}
          grain={0.35}
          interactive={true}
          backToTop={true}
          logoSrc={COMPANY.assets.logoPrimary}
          logoAlt={COMPANY.legalName}
          taglineNote={COMPANY.missionVision}
          copyrightName={COMPANY.legalName}
        />
      </div>
    </BrowserRouter>
  );
}
