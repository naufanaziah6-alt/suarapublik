import React from 'react';
import { ArrowLeft, Lightbulb } from 'lucide-react';
import { AnimatedCheckmark } from '../components/SuccessAnimations';
import { Aspiration } from '../types';

interface AspirationSuccessPageProps {
  aspiration: Aspiration;
  onBackHome: () => void;
  onSendAnother: () => void;
}

export const AspirationSuccessPage: React.FC<AspirationSuccessPageProps> = ({
  aspiration,
  onBackHome,
  onSendAnother,
}) => {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2A4A] shadow-sm transition-all hover:bg-slate-50 active:scale-[0.97] min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 text-center shadow-xl shadow-[#1E2A4A]/5">
        <AnimatedCheckmark color="#F59E0B" />

        <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-[#1E2A4A]">
          Aspirasi Terkirim!
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          Terima kasih atas partisipasi Anda,{' '}
          <span className="font-semibold text-[#1E2A4A]">{aspiration.senderName}</span>. Masukan
          Anda sangat berharga bagi peningkatan kualitas layanan kami.
        </p>

        <div className="mt-6 rounded-2xl border border-amber-200/70 bg-amber-50/50 p-5 text-left">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-800">
            <span className="font-mono-code font-bold">{aspiration.id}</span>
            <span aria-hidden="true">·</span>
            <span>{aspiration.type}</span>
            <span aria-hidden="true">·</span>
            <span>{aspiration.category}</span>
          </div>
          <p className="mt-2 text-sm text-[#1E2A4A] leading-relaxed">{aspiration.content}</p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onSendAnother}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-6 py-3 text-sm font-semibold text-amber-800 transition-all hover:bg-amber-100 active:scale-[0.98]"
          >
            <Lightbulb className="h-4 w-4" />
            <span>Kirim Aspirasi Lain</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-[#1E2A4A] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#283862] active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    </div>
  );
};
