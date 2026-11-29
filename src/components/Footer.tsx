import React from 'react';
import { Megaphone } from 'lucide-react';

export const Footer: React.FC<{ hasBottomNav?: boolean }> = ({ hasBottomNav = false }) => {
  return (
    <footer
      className={`border-t border-slate-200/80 bg-white/70 backdrop-blur-sm ${
        hasBottomNav ? 'pb-20 md:pb-6' : 'pb-6'
      } pt-6`}
    >
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 text-center sm:text-left">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1E2A4A]">
          <Megaphone className="h-4 w-4 text-[#FF6B6B]" />
          <span>SuaraPublik - Suaramu Berarti</span>
        </div>
        <p className="text-xs text-slate-500">
          Layanan Pengaduan &amp; Aspirasi Masyarakat Terpadu · 2026
        </p>
      </div>
    </footer>
  );
};
