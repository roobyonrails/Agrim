import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { HelpModal } from './components/HelpButton';
import { CreateLock } from './pages/CreateLock';
import { DealDetails } from './pages/DealDetails';
import { FarmerHome } from './pages/FarmerHome';
import { TraderHome } from './pages/TraderHome';
import { Marketplace } from './pages/Marketplace';
import { Trading } from './pages/Trading';
import { MyDeals } from './pages/MyDeals';
import { PriceHistory } from './pages/PriceHistory';
import { HelpPage } from './pages/HelpPage';
import { AgencyDashboard } from './pages/Agency';
import { ProfilePage } from './pages/Profile';
import { Swap } from './pages/Swap';
import { Welcome } from './pages/Welcome';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const showBottomNav = pathname !== '/';

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/farmer" element={<FarmerHome />} />
        <Route path="/trader" element={<TraderHome />} />
        <Route path="/create" element={<CreateLock />} />
        <Route path="/market" element={<Marketplace />} />
        <Route path="/trade" element={<Trading />} />
        <Route path="/deal/:id" element={<DealDetails />} />
        <Route path="/deals" element={<MyDeals />} />
        <Route path="/prices" element={<PriceHistory />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/agency" element={<AgencyDashboard />} />
        <Route path="/profile/:id" element={<ProfilePage />} />
        {/* Swap route kept but NOT linked anywhere — functionality commented out. */}
        <Route path="/swap" element={<Swap />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showBottomNav && <BottomNav />}
      <HelpModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </AppProvider>
  );
}
