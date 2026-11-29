import React, { useState } from 'react';
import { ArrowLeft, Copy, Check, SearchCheck } from 'lucide-react';
import { AnimatedCheckmark, ConfettiBurst } from '../components/SuccessAnimations';
import { StatusBadge } from '../components/StatusBadge';
import { Report } from '../types';

interface ComplaintSuccessPageProps {
  report: Report;
  onBackHome: () => void;
  onCheckStatus: (reportId: string) => void;
}

export const ComplaintSuccessPage: React.FC<ComplaintSuccessPageProps> = ({
  report,
  onBackHome,
  onCheckStatus,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(report.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy method
      const temp = document.createElement('textarea');
      temp.value = report.id;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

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

      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 text-center shadow-xl shadow-[#1E2A4A]/5">
        <ConfettiBurst />

        <div className="relative z-10">
          <AnimatedCheckmark color="#10B981" />

          <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-[#1E2A4A]">
            Laporan Terkirim!
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-md mx-auto">
            Terima kasih, <span className="font-semibold text-[#1E2A4A]">{report.reporterName}</span>.
            Pengaduan Anda telah tercatat dalam sistem dan akan segera diverifikasi oleh Humas.
          </p>

          {/* Report Ticket Number Box */}
          <div className="mt-7 rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-wide text-slate-500">
              Nomor Laporan Anda
            </p>
            <div className="mt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="font-mono-code text-2xl sm:text-3xl font-bold tracking-wider text-[#1E2A4A]">
                {report.id}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all active:scale-[0.97] ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white text-[#1E2A4A] border border-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] shadow-sm'
                }`}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Nomor Tersalin!' : 'Salin Nomor'}</span>
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
              <span>Kategori: {report.category}</span>
              <span aria-hidden="true">·</span>
              <StatusBadge status={report.status} size="sm" />
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onCheckStatus(report.id)}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#0D9488] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <SearchCheck className="h-4 w-4" />
              <span>Cek Status Laporan</span>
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
    </div>
  );
};
