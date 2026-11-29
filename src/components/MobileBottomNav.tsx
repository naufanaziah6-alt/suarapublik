import React from 'react';
import { Home, MessageSquareWarning, Lightbulb, SearchCheck, ShieldCheck } from 'lucide-react';
import { AppPage, UserRole } from '../types';

interface MobileBottomNavProps {
  currentPage: AppPage;
  role: UserRole;
  onNavigate: (page: AppPage) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  role,
  onNavigate,
}) => {
  const items: { page: AppPage; label: string; icon: React.ReactNode; activeColor: string }[] =
    role === 'humas'
      ? [
          {
            page: 'humas',
            label: 'Panel Humas',
            icon: <ShieldCheck className="h-5 w-5" />,
            activeColor: 'text-[#2563EB]',
          },
          {
            page: 'home',
            label: 'Beranda',
            icon: <Home className="h-5 w-5" />,
            activeColor: 'text-[#1E2A4A]',
          },
          {
            page: 'status',
            label: 'Cek Status',
            icon: <SearchCheck className="h-5 w-5" />,
            activeColor: 'text-emerald-600',
          },
        ]
      : [
          {
            page: 'home',
            label: 'Beranda',
            icon: <Home className="h-5 w-5" />,
            activeColor: 'text-[#1E2A4A]',
          },
          {
            page: 'complaint',
            label: 'Pengaduan',
            icon: <MessageSquareWarning className="h-5 w-5" />,
            activeColor: 'text-[#F45D5D]',
          },
          {
            page: 'aspiration',
            label: 'Aspirasi',
            icon: <Lightbulb className="h-5 w-5" />,
            activeColor: 'text-amber-600',
          },
          {
            page: 'status',
            label: 'Cek Status',
            icon: <SearchCheck className="h-5 w-5" />,
            activeColor: 'text-emerald-600',
          },
        ];

  return (
    <nav
      aria-label="Navigasi bawah"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(30,42,74,0.06)]"
    >
      <div
        className={`grid h-full items-center ${
          items.length === 3 ? 'grid-cols-3' : 'grid-cols-4'
        }`}
      >
        {items.map((item) => {
          const isActive =
            currentPage === item.page ||
            (item.page === 'complaint' && currentPage === 'complaint-success') ||
            (item.page === 'aspiration' && currentPage === 'aspiration-success');

          return (
            <button
              key={item.page}
              type="button"
              onClick={() => onNavigate(item.page)}
              className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                isActive ? item.activeColor : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
