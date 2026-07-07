import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { AboutUs } from './components/AboutUs';
import { AuthPages } from './components/AuthPages';
import { CustomerPanel } from './components/CustomerPanel';
import { ProviderPanel } from './components/ProviderPanel';
import { AdminPanel } from './components/AdminPanel';

function DashboardAppContent() {
  const { currentPanel, currentPage } = useApp();

  const renderPanel = () => {
    if (currentPanel === 'public') {
      if (currentPage === 'about') return <AboutUs />;
      if (currentPage === 'join-provider') return <AuthPages type="join-provider" />;
      return <CustomerPanel />;
    }

    if (currentPanel === 'customer') return <CustomerPanel />;
    if (currentPanel === 'provider') return <ProviderPanel />;
    if (currentPanel === 'admin') return <AdminPanel />;

    return <CustomerPanel />;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {renderPanel()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <DashboardAppContent />
    </AppProvider>
  );
}
