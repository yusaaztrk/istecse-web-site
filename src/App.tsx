import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { FrontendPage } from './pages/FrontendPage';
import { BackendPage } from './pages/BackendPage';
import { FullStackPage } from './pages/FullStackPage';
import { APIPage } from './pages/APIPage';
import { OptimizationPage } from './pages/OptimizationPage';
import { EcommercePage } from './pages/EcommercePage';
import { IOSPage } from './pages/IOSPage';
import { AndroidPage } from './pages/AndroidPage';
import { CrossPlatformPage } from './pages/CrossPlatformPage';
import { UIDesignPage } from './pages/UIDesignPage';
import { DeploymentPage } from './pages/DeploymentPage';
import { LogoDesignPage } from './pages/LogoDesignPage';
import { BusinessCardPage } from './pages/BusinessCardPage';
import { BrochureDesignPage } from './pages/BrochureDesignPage';
import { SocialMediaPage } from './pages/SocialMediaPage';
import { AdsManagementPage } from './pages/AdsManagementPage';
import { SEOPage } from './pages/SEOPage';
import { B2BERPPage } from './pages/B2BERPPage';
import { B2CPage } from './pages/B2CPage';
import { KVKKPage } from './pages/KVKKPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { Footer } from './components/Footer';

function App() {
  return (
    <Router>
      <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-turquoise-500 selection:text-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/frontend" element={<FrontendPage />} />
          <Route path="/backend" element={<BackendPage />} />
          <Route path="/fullstack" element={<FullStackPage />} />
          <Route path="/api" element={<APIPage />} />
          <Route path="/optimization" element={<OptimizationPage />} />
          <Route path="/ecommerce" element={<EcommercePage />} />
          <Route path="/ios" element={<IOSPage />} />
          <Route path="/android" element={<AndroidPage />} />
          <Route path="/cross-platform" element={<CrossPlatformPage />} />
          <Route path="/ui-ux" element={<UIDesignPage />} />
          <Route path="/deployment" element={<DeploymentPage />} />
          <Route path="/logo-design" element={<LogoDesignPage />} />
          <Route path="/business-card" element={<BusinessCardPage />} />
          <Route path="/brochure-design" element={<BrochureDesignPage />} />
          <Route path="/social-media" element={<SocialMediaPage />} />
          <Route path="/ads-management" element={<AdsManagementPage />} />
          <Route path="/seo" element={<SEOPage />} />
          <Route path="/b2b-erp" element={<B2BERPPage />} />
          <Route path="/b2c" element={<B2CPage />} />
          <Route path="/kvkk" element={<KVKKPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
