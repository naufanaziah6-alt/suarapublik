import React from 'react';
import { LogOut, Megaphone, ShieldCheck } from 'lucide-react';
import { AppPage, User } from '../types';

interface HeaderProps {
  user: User;
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  currentPage,
  onNavigate,
  onLogout,
}) => {
  const isHumas = user.role === 'humas';

  const navItems: { page: AppPage; label: string }[] = isHumas
    ? [
        { page: 'humas', label: 'Panel Humas' },
        { page: 'home', label: 'Beranda Publik' },
        { page: 'status', label: 'Cek Status' },
      ]
    : [
        { page: 'home', label: 'Beranda' },
        { page: 'complaint', label: 'Pengaduan' },
        { page: 'aspiration', label: 'Aspirasi' },
        { page: 'status', label: 'Cek Status' },
      ];

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-gradient-to-r from-[#1E2A4A] via-[#233666] to-[#2563EB] text-white shadow-md shadow-[#1E2A4A]/15">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => onNavigate(isHumas ? 'humas' : 'home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg py-1"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 shadow-inner">
            <Megaphone className="h-5 w-5 text-[#FF8585]" />
          </span>
          <span className="text-lg md:text-xl font-bold tracking-tight text-white">
            SuaraPublik
          </span>
        </button>

        {/* Zone 2: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'complaint' && currentPage === 'complaint-success') ||
              (item.page === 'aspiration' && currentPage === 'aspiration-success');

            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-white' : 'text-blue-100/80 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FF6B6B]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {isHumas && (
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-blue-100 whitespace-nowrap shrink-0">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              Petugas Humas
            </span>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-xl bg-white/12 hover:bg-white/20 active:scale-[0.97] border border-white/20 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-all whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
};
