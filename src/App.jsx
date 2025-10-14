import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import AgentRecruitmentPage from '@/pages/AgentRecruitmentPage';
import ClientServicesPage from '@/pages/ClientServicesPage';
import ContactPage from '@/pages/ContactPage';
import BimaSakhiPage from '@/pages/BimaSakhiPage';
import './i18n'; // Make sure i18n is imported

// A simple loading component to show while translations are loading
const LoadingFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    Loading...
  </div>
);

function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/agent-recruitment" element={<AgentRecruitmentPage />} />
              <Route path="/bima-sakhi-yojana" element={<BimaSakhiPage />} />
              <Route path="/client-services" element={<ClientServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    </Suspense>
  );
}

export default App;