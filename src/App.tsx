/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppPage, Aspiration, Report, User } from './types';
import {
  getAppStatistics,
  getAspirations,
  getCurrentUser,
  getReports,
  initializeStorage,
  logoutAccount,
} from './storage';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { ComplaintFormPage } from './pages/ComplaintFormPage';
import { ComplaintSuccessPage } from './pages/ComplaintSuccessPage';
import { AspirationFormPage } from './pages/AspirationFormPage';
import { AspirationSuccessPage } from './pages/AspirationSuccessPage';
import { StatusCheckPage } from './pages/StatusCheckPage';
import { HumasPanelPage } from './pages/HumasPanelPage';

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    initializeStorage();
    return getCurrentUser();
  });

  const [currentPage, setCurrentPage] = useState<AppPage>(() => {
    const existing = getCurrentUser();
    if (!existing) return 'auth';
    return existing.role === 'humas' ? 'humas' : 'home';
  });

  const [reports, setReports] = useState<Report[]>(() => getReports());
  const [aspirations, setAspirations] = useState<Aspiration[]>(() => getAspirations());
  const [stats, setStats] = useState(() => getAppStatistics());

  const [lastSubmittedReport, setLastSubmittedReport] = useState<Report | null>(null);
  const [lastSubmittedAspiration, setLastSubmittedAspiration] = useState<Aspiration | null>(null);
  const [statusInspectId, setStatusInspectId] = useState<string>('');

  const refreshData = useCallback(() => {
    setReports(getReports());
    setAspirations(getAspirations());
    setStats(getAppStatistics());
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: AppPage) => {
    if (!user && page !== 'auth') {
      setCurrentPage('auth');
      return;
    }
    if (page === 'status') {
      setStatusInspectId('');
    }
    refreshData();
    setCurrentPage(page);
  };

  const handleAuthSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    refreshData();
    setCurrentPage(loggedInUser.role === 'humas' ? 'humas' : 'home');
  };

  const handleLogout = () => {
    logoutAccount();
    setUser(null);
    setLastSubmittedReport(null);
    setLastSubmittedAspiration(null);
    setStatusInspectId('');
    setCurrentPage('auth');
  };

  const handleComplaintSubmitted = (report: Report) => {
    setLastSubmittedReport(report);
    refreshData();
    setCurrentPage('complaint-success');
  };

  const handleAspirationSubmitted = (aspiration: Aspiration) => {
    setLastSubmittedAspiration(aspiration);
    refreshData();
    setCurrentPage('aspiration-success');
  };

  const handleInspectReport = (reportId: string) => {
    setStatusInspectId(reportId);
    refreshData();
    setCurrentPage('status');
  };

  if (!user || currentPage === 'auth') {
    return <AuthPage onSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC] text-[#1E2A4A]">
      <Header
        user={user}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentPage === 'home' && (
              <HomePage
                user={user}
                reports={reports}
                stats={stats}
                onNavigate={handleNavigate}
                onInspectReport={handleInspectReport}
              />
            )}

            {currentPage === 'complaint' && (
              <ComplaintFormPage
                user={user}
                onBackHome={() => handleNavigate('home')}
                onSubmitted={handleComplaintSubmitted}
              />
            )}

            {currentPage === 'complaint-success' && lastSubmittedReport && (
              <ComplaintSuccessPage
                report={lastSubmittedReport}
                onBackHome={() => handleNavigate('home')}
                onCheckStatus={handleInspectReport}
              />
            )}

            {currentPage === 'aspiration' && (
              <AspirationFormPage
                user={user}
                onBackHome={() => handleNavigate('home')}
                onSubmitted={handleAspirationSubmitted}
              />
            )}

            {currentPage === 'aspiration-success' && lastSubmittedAspiration && (
              <AspirationSuccessPage
                aspiration={lastSubmittedAspiration}
                onBackHome={() => handleNavigate('home')}
                onSendAnother={() => handleNavigate('aspiration')}
              />
            )}

            {currentPage === 'status' && (
              <StatusCheckPage
                initialReportId={statusInspectId}
                availableReports={reports}
                onBackHome={() => handleNavigate('home')}
                onDataUpdated={refreshData}
              />
            )}

            {currentPage === 'humas' && (
              <HumasPanelPage
                user={user}
                reports={reports}
                aspirations={aspirations}
                stats={stats}
                onBackHome={() => handleNavigate('home')}
                onDataUpdated={refreshData}
                onHumasAuthenticated={handleAuthSuccess}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer hasBottomNav />
      <MobileBottomNav
        currentPage={currentPage}
        role={user.role}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
