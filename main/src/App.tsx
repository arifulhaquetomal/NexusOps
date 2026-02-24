import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { ProductPage } from './pages/ProductPage';
import { ModulesPage } from './pages/ModulesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { DashboardLayout } from './pages/dashboard/DashboardLayout';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { CustomerOS } from './pages/dashboard/CustomerOS';
import { LeadOS } from './pages/dashboard/LeadOS';
import { SocialOS } from './pages/dashboard/SocialOS';
import { AnalyticsOS } from './pages/dashboard/AnalyticsOS';
import { Settings } from './pages/dashboard/Settings';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <>
      {!isDashboard && <Navbar />}
      <Routes>
        <Route path="/" element={<><LandingPage /><Footer /></>} />
        <Route path="/product" element={<><ProductPage /><Footer /></>} />
        <Route path="/modules" element={<><ModulesPage /><Footer /></>} />
        <Route path="/pricing" element={<><PricingPage /><Footer /></>} />
        <Route path="/about" element={<><AboutPage /><Footer /></>} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="customer-os" element={<CustomerOS />} />
          <Route path="lead-os" element={<LeadOS />} />
          <Route path="social-os" element={<SocialOS />} />
          <Route path="analytics-os" element={<AnalyticsOS />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </>
  );
}
