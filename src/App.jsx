import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import PortfolioLayout from './layouts/PortfolioLayout';
import KksystemsLayout from './layouts/KksystemsLayout';
import HomePage from './components/HomePage';
import ErrorBoundary from './components/ErrorBoundary';
import SeoManager from './components/SeoManager';
import { lazyRoute } from './utils/lazyRoute';

const MultiStoreLayout = lazyRoute(() => import('./layouts/MultiStoreLayout'));
const MsHome = lazyRoute(() => import('./pages/multistore/Home'));
const MsSaas = lazyRoute(() => import('./pages/multistore/Saas'));
const MsGrowth = lazyRoute(() => import('./pages/multistore/Growth'));
const MsBilling = lazyRoute(() => import('./pages/multistore/Billing'));
const MsPos = lazyRoute(() => import('./pages/multistore/Pos'));
const MsActivities = lazyRoute(() => import('./pages/multistore/Activities'));
const MsTeamApp = lazyRoute(() => import('./pages/multistore/TeamApp'));
const MsManagerApp = lazyRoute(() => import('./pages/multistore/ManagerApp'));
const MsFeatures = lazyRoute(() => import('./pages/multistore/Features'));
const MsDemo = lazyRoute(() => import('./pages/multistore/Demo'));
const MsBusinesses = lazyRoute(() => import('./pages/multistore/Businesses'));
const MsPricing = lazyRoute(() => import('./pages/multistore/Pricing'));
const MsStart = lazyRoute(() => import('./pages/multistore/Start'));
const MsQuestions = lazyRoute(() => import('./pages/multistore/Questions'));
const MsBuy = lazyRoute(() => import('./pages/multistore/Buy'));
const ProjectDetail = lazyRoute(() => import('./components/Projects/ProjectDetail'));
const WorkPage = lazyRoute(() => import('./components/Work/WorkPage'));
const LearningPage = lazyRoute(() => import('./components/Learning/LearningPage'));
const LearningMaterials = lazyRoute(() => import('./components/Learning/LearningMaterials'));
const MaterialDetail = lazyRoute(() => import('./components/Learning/MaterialDetail'));
const LearningDetail = lazyRoute(() => import('./components/Learning/LearningDetail'));

// KKSYSTEMS multi-page imports
const KksystemsHome = lazyRoute(() => import('./pages/kksystems/Home'));
const KksystemsWork = lazyRoute(() => import('./pages/kksystems/Work'));
const KksystemsWorkDetails = lazyRoute(() => import('./pages/kksystems/WorkDetails'));
const KksystemsLearning = lazyRoute(() => import('./pages/kksystems/Learning'));
const KksystemsLearningDetails = lazyRoute(() => import('./pages/kksystems/LearningDetails'));
const KksystemsLearningPractice = lazyRoute(() => import('./pages/kksystems/LearningPractice'));
const KksystemsLearningLiveCode = lazyRoute(() => import('./pages/kksystems/LearningLiveCode'));
const KksystemsContact = lazyRoute(() => import('./pages/kksystems/Contact'));
const KksystemsAbout = lazyRoute(() => import('./pages/kksystems/About'));
const KksystemsServices = lazyRoute(() => import('./pages/kksystems/Services'));
const KksystemsProducts = lazyRoute(() => import('./pages/kksystems/Products'));
const BakeryDemo = lazyRoute(() => import('./pages/kksystems/BakeryDemo'));
const CoreEnitexa = lazyRoute(() => import('./pages/kksystems/CoreEnitexa'));
const EnitexaAI = lazyRoute(() => import('./pages/kksystems/EnitexaAI'));
const EnitexaSaaS = lazyRoute(() => import('./pages/kksystems/EnitexaSaaS'));
const EnitexaSaaSDemo = lazyRoute(() => import('./pages/kksystems/EnitexaSaaSDemo'));
const CleansoLayout = lazyRoute(() => import('./layouts/CleansoLayout'));
const ClHome = lazyRoute(() => import('./pages/cleanso/Home'));
const ClCounter = lazyRoute(() => import('./pages/cleanso/Counter'));
const ClApps = lazyRoute(() => import('./pages/cleanso/Apps'));
const ClFeatures = lazyRoute(() => import('./pages/cleanso/Features'));
const ClLaundries = lazyRoute(() => import('./pages/cleanso/Laundries'));
const ClPricing = lazyRoute(() => import('./pages/cleanso/Pricing'));
const ClStart = lazyRoute(() => import('./pages/cleanso/Start'));
const SaaSDevelopment = lazyRoute(() => import('./pages/kksystems/SaaSDevelopment'));
const ServiceDetail = lazyRoute(() => import('./components/KkSystems/ServiceDetail'));
const ExpenserLanding = lazyRoute(() => import('./pages/ExpenserLanding'));

// Solution Pages
const MobileSolutions = lazyRoute(() => import('./pages/kksystems/solutions/MobileSolutions'));
const WebSolutions = lazyRoute(() => import('./pages/kksystems/solutions/WebSolutions'));
const ERPSolutions = lazyRoute(() => import('./pages/kksystems/solutions/ERPSolutions'));
const MobileAppDevDetail = lazyRoute(() => import('./pages/kksystems/MobileAppDevDetail'));

// ERP Imports
const ERPDashboard = lazyRoute(() => import('./pages/kksystems/erp/Dashboard'));
const ERPEmployees = lazyRoute(() => import('./pages/kksystems/erp/Employees'));
const ERPInventory = lazyRoute(() => import('./pages/kksystems/erp/Inventory'));
const ERPAnalytics = lazyRoute(() => import('./pages/kksystems/erp/Analytics'));
const ERPCustomers = lazyRoute(() => import('./pages/kksystems/erp/Customers'));
const ERPClients = lazyRoute(() => import('./pages/kksystems/erp/Clients'));
const ERPProjects = lazyRoute(() => import('./pages/kksystems/erp/Projects'));
const ERPSites = lazyRoute(() => import('./pages/kksystems/erp/Sites'));

function LegacyBrandRedirect({ fromPrefix }) {
  const location = useLocation();
  // Match the prefix as a full path segment so /enitexa does not eat /enitexa.ai
  const newPathname = location.pathname.replace(
    new RegExp(`^${fromPrefix.replace(/\./g, '\\.')}(?=/|$)`),
    '/enitexa.ai'
  );

  return (
    <Navigate
      to={{
        pathname: newPathname,
        search: location.search,
        hash: location.hash,
      }}
      replace
    />
  );
}

function RouteLoader() {
  return (
    <div className="flex min-h-[30vh] items-center justify-center">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-gray-400/40 border-t-gray-500" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <SeoManager />
      <ErrorBoundary>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            {/* Main Portfolio Layout Wrap */}
            <Route path="/" element={<PortfolioLayout />}>
              <Route index element={<HomePage />} />
              <Route path="work" element={<WorkPage />} />
              <Route path="learning" element={<LearningPage />} />
              <Route path="learning/materials" element={<LearningMaterials />} />
              <Route path="learning/materials/:slug" element={<MaterialDetail />} />
              <Route path="learning/:slug" element={<LearningDetail />} />
              <Route path="our-projects/:projectSlug" element={<ProjectDetail />} />
            </Route>

            {/* Cleanso: its own website inside Enitexa.Ai */}
            <Route path="/enitexa.ai/cleanso" element={<CleansoLayout />}>
              <Route index element={<ClHome />} />
              <Route path="counter" element={<ClCounter />} />
              <Route path="apps" element={<ClApps />} />
              <Route path="features" element={<ClFeatures />} />
              <Route path="laundries" element={<ClLaundries />} />
              <Route path="pricing" element={<ClPricing />} />
              <Route path="start" element={<ClStart />} />
              <Route path="*" element={<Navigate to="/enitexa.ai/cleanso" replace />} />
            </Route>

            {/* MultiStore: its own website inside Enitexa.Ai */}
            <Route path="/enitexa.ai/multistore" element={<MultiStoreLayout />}>
              <Route index element={<MsHome />} />
              <Route path="growth" element={<MsGrowth />} />
              <Route path="saas" element={<MsSaas />} />
              <Route path="pos" element={<MsPos />} />
              <Route path="billing" element={<MsBilling />} />
              <Route path="activities" element={<MsActivities />} />
              <Route path="team-app" element={<MsTeamApp />} />
              <Route path="manager-app" element={<MsManagerApp />} />
              <Route path="features" element={<MsFeatures />} />
              <Route path="demo" element={<MsDemo />} />
              <Route path="businesses" element={<MsBusinesses />} />
              <Route path="pricing" element={<MsPricing />} />
              <Route path="start" element={<MsStart />} />
              <Route path="questions" element={<MsQuestions />} />
              <Route path="order" element={<MsBuy />} />
              <Route path="*" element={<Navigate to="/enitexa.ai/multistore" replace />} />
            </Route>

            {/* New Company Website Layout Wrap */}
            <Route path="/enitexa.ai" element={<KksystemsLayout />}>
              <Route index element={<KksystemsHome />} />
              <Route path="services" element={<KksystemsServices />} />
              <Route path="services/saas-product-development" element={<SaaSDevelopment />} />
              <Route path="services/:slug" element={<ServiceDetail />} />
              <Route path="products" element={<KksystemsProducts />} />
              <Route path="products/orders" element={<Navigate to="/enitexa.ai/multistore" replace />} />
              <Route path="products/bakery" element={<BakeryDemo />} />
              <Route path="work" element={<KksystemsWork />} />
              <Route path="work/:id" element={<KksystemsWorkDetails />} />
              <Route path="learning" element={<KksystemsLearning />} />
              <Route path="learning/practice" element={<KksystemsLearningPractice />} />
              <Route path="learning/practice/live" element={<KksystemsLearningLiveCode />} />
              <Route path="learning/:id" element={<KksystemsLearningDetails />} />
              <Route path="core-enitexa" element={<CoreEnitexa />} />
              <Route path="ai" element={<EnitexaAI />} />
              <Route path="saas" element={<EnitexaSaaS />} />
              <Route path="saas/demo" element={<EnitexaSaaSDemo />} />
              <Route path="contact" element={<KksystemsContact />} />
              <Route path="about" element={<KksystemsAbout />} />

              {/* ERP Routes */}
              <Route path="erp/dashboard" element={<ERPDashboard />} />
              <Route path="erp/employees" element={<ERPEmployees />} />
              <Route path="erp/inventory" element={<ERPInventory />} />
              <Route path="erp/analytics" element={<ERPAnalytics />} />
              <Route path="erp/customers" element={<ERPCustomers />} />
              <Route path="erp/clients" element={<ERPClients />} />
              <Route path="erp/projects" element={<ERPProjects />} />
              <Route path="erp/sites" element={<ERPSites />} />

              {/* Solution Detail Pages */}
              <Route path="solutions/mobile" element={<MobileSolutions />} />
              <Route path="solutions/mobile-detail" element={<MobileAppDevDetail />} />
              <Route path="solutions/web" element={<WebSolutions />} />
              <Route path="solutions/erp" element={<ERPSolutions />} />
              <Route path="solutions/laundry" element={<Navigate to="/enitexa.ai/cleanso" replace />} />
            </Route>

            {/* Legacy: redirect old brand URLs */}
            <Route path="/kksystems" element={<Navigate to="/enitexa.ai" replace />} />
            <Route path="/kksystems/*" element={<LegacyBrandRedirect fromPrefix="/kksystems" />} />
            <Route path="/hexenity" element={<Navigate to="/enitexa.ai" replace />} />
            <Route path="/hexenity/*" element={<LegacyBrandRedirect fromPrefix="/hexenity" />} />
            <Route path="/enitexa" element={<Navigate to="/enitexa.ai" replace />} />
            <Route path="/enitexa/*" element={<LegacyBrandRedirect fromPrefix="/enitexa" />} />

            {/* Expenser Landing Page */}
            <Route path="/expenser" element={<ExpenserLanding />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
