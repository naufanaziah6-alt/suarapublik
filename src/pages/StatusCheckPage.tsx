import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Search,
  SearchCheck,
  Inbox,
  Clock,
  CheckCircle2,
  MapPin,
  Calendar,
  User as UserIcon,
  MessageSquareQuote,
  Star,
  AlertCircle,
  Send,
  FileSearch,
} from 'lucide-react';
import { FloatingInput, FloatingTextarea } from '../components/FloatingInput';
import { StatusBadge } from '../components/StatusBadge';
import {
  findReportByNumber,
  formatIndonesianDate,
  submitReportSatisfaction,
} from '../storage';
import { Report, ReportStatus } from '../types';

interface StatusCheckPageProps {
  initialReportId?: string;
  availableReports: Report[];
  onBackHome: () => void;
  onDataUpdated: () => void;
}

const TIMELINE_STEPS: {
  status: ReportStatus;
  label: string;
  desc: string;
  icon: React.ReactNode;
  activeBg: string;
  activeBorder: string;
  activeText: string;
}[] = [
  {
    status: 'Diterima',
    label: 'Diterima',
    desc: 'Laporan tercatat & menunggu verifikasi',
    icon: <Inbox className="h-5 w-5" />,
    activeBg: 'bg-blue-600 text-white shadow-lg shadow-blue-600/25',
    activeBorder: 'border-blue-600',
    activeText: 'text-blue-700',
  },
  {
    status: 'Diproses',
    label: 'Diproses',
    desc: 'Sedang ditindaklanjuti oleh unit terkait',
    icon: <Clock className="h-5 w-5" />,
    activeBg: 'bg-amber-500 text-white shadow-lg shadow-amber-500/25',
    activeBorder: 'border-amber-500',
    activeText: 'text-amber-700',
  },
  {
    status: 'Selesai',
    label: 'Selesai',
    desc: 'Penanganan tuntas & dapat dinilai',
    icon: <CheckCircle2 className="h-5 w-5" />,
    activeBg: 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25',
    activeBorder: 'border-emerald-600',
    activeText: 'text-emerald-700',
  },
];

export const StatusCheckPage: React.FC<StatusCheckPageProps> = ({
  initialReportId = '',
  availableReports,
  onBackHome,
  onDataUpdated,
}) => {
  const [query, setQuery] = useState(initialReportId);
  const [inputError, setInputError] = useState('');
  const [searched, setSearched] = useState(Boolean(initialReportId));
  const [foundReport, setFoundReport] = useState<Report | null>(() =>
    initialReportId ? findReportByNumber(initialReportId) : null
  );

  // Satisfaction rating state
  const [stars, setStars] = useState<number>(0);
  const [hoverStars, setHoverStars] = useState<number>(0);
  const [ratingComment, setRatingComment] = useState('');
  const [ratingError, setRatingError] = useState('');
  const [ratingSavedNotice, setRatingSavedNotice] = useState(false);

  useEffect(() => {
    if (initialReportId) {
      setQuery(initialReportId);
      const found = findReportByNumber(initialReportId);
      setFoundReport(found);
      setSearched(true);
      if (found?.rating) {
        setStars(found.rating.stars);
        setRatingComment(found.rating.comment);
      } else {
        setStars(0);
        setRatingComment('');
      }
    }
  }, [initialReportId]);

  const performSearch = (ticketCode: string) => {
    const clean = ticketCode.trim();
    if (!clean) {
      setInputError('Masukkan nomor laporan terlebih dahulu.');
      return;
    }
    setInputError('');
    const result = findReportByNumber(clean);
    setFoundReport(result);
    setSearched(true);
    setRatingSavedNotice(false);
    setRatingError('');
    if (result?.rating) {
      setStars(result.rating.stars);
      setRatingComment(result.rating.comment);
    } else {
      setStars(0);
      setRatingComment('');
    }
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  const handleQuickSelect = (reportId: string) => {
    setQuery(reportId);
    performSearch(reportId);
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foundReport) return;

    if (stars < 1 || stars > 5) {
      setRatingError('Pilih penilaian bintang dari 1 sampai 5.');
      return;
    }
    if (!ratingComment.trim()) {
      setRatingError('Tuliskan komentar singkat atas layanan yang Anda terima.');
      return;
    }

    setRatingError('');
    const updated = submitReportSatisfaction(foundReport.id, stars, ratingComment);
    if (updated) {
      setFoundReport(updated);
      setRatingSavedNotice(true);
      onDataUpdated();
    }
  };

  const currentStepIndex = foundReport
    ? TIMELINE_STEPS.findIndex((s) => s.status === foundReport.status)
    : -1;
  const progressPercent =
    currentStepIndex === 0 ? 18 : currentStepIndex === 1 ? 55 : currentStepIndex === 2 ? 100 : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2A4A] shadow-sm transition-all hover:bg-slate-50 active:scale-[0.97] min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Search Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-[#1E2A4A]/5">
        <div className="bg-gradient-to-r from-[#10B981] to-[#0D9488] px-6 py-6 sm:px-8 text-white">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <SearchCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Cek Status Laporan</h1>
              <p className="mt-0.5 text-xs sm:text-sm text-emerald-50">
                Masukkan nomor laporan (contoh: SP-2026-0001) untuk memantau progres penanganan.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmitSearch} noValidate className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <FloatingInput
                id="status-search-input"
                label="Nomor Laporan (contoh: SP-2026-0001)"
                icon={<Search className="h-4 w-4" />}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value.toUpperCase());
                  if (inputError) setInputError('');
                }}
                error={inputError}
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#10B981] to-[#0D9488] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <Search className="h-4 w-4" />
              <span>Cek Status</span>
            </button>
          </form>

          {/* Quick-pick recent ticket numbers */}
          {availableReports.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Pilih cepat nomor laporan:</span>
              {availableReports.slice(0, 5).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleQuickSelect(r.id)}
                  className={`rounded-xl border px-3 py-1.5 font-mono-code text-xs font-semibold transition-all ${
                    foundReport?.id === r.id
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-slate-50 text-[#1E2A4A] hover:border-emerald-300 hover:bg-emerald-50/40'
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Result Area */}
      {searched && !foundReport && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-red-200/80 bg-white p-8 text-center shadow-lg"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <FileSearch className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-lg sm:text-xl font-bold text-[#1E2A4A]">
            Nomor laporan tidak ditemukan
          </h2>
          <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
            Nomor <span className="font-mono-code font-semibold text-[#1E2A4A]">{query}</span> tidak
            terdaftar di sistem. Pastikan penulisan nomor laporan sudah benar (misalnya{' '}
            <span className="font-mono-code font-semibold">SP-2026-0001</span>).
          </p>
        </motion.div>
      )}

      {foundReport && (
        <motion.div
          key={foundReport.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Report Details & Timeline Card */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-[#1E2A4A]/5 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono-code font-bold text-sm text-[#1E2A4A]">
                    {foundReport.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{foundReport.category}</span>
                </div>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#1E2A4A]">
                  {foundReport.title}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <UserIcon className="h-4 w-4 text-slate-400" />
                    {foundReport.reporterName}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {foundReport.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    {formatIndonesianDate(foundReport.createdAt)}
                  </span>
                </div>
              </div>

              <StatusBadge status={foundReport.status} />
            </div>

            {/* Colored Animated Progress Timeline */}
            <div>
              <h3 className="text-sm font-bold text-[#1E2A4A] mb-5">Progres Penanganan Laporan</h3>

              {/* Desktop / Horizontal Timeline */}
              <div className="relative">
                {/* Progress Track (hidden on mobile stacked, shown on sm+) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute left-10 right-10 top-6 h-1.5 rounded-full bg-slate-100 overflow-hidden"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${
                      currentStepIndex === 0
                        ? 'bg-blue-600'
                        : currentStepIndex === 1
                          ? 'bg-gradient-to-r from-blue-600 to-amber-500'
                          : 'bg-gradient-to-r from-blue-600 via-amber-500 to-emerald-500'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                  {TIMELINE_STEPS.map((step, index) => {
                    const isReached = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;

                    return (
                      <div key={step.status} className="flex sm:flex-col sm:items-center sm:text-center gap-4 sm:gap-3">
                        <motion.div
                          initial={{ scale: 0.85, opacity: 0.5 }}
                          animate={{ scale: isCurrent ? 1.08 : 1, opacity: 1 }}
                          transition={{ duration: 0.35, delay: index * 0.1 }}
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 transition-all ${
                            isReached
                              ? `${step.activeBg} ${step.activeBorder}`
                              : 'border-slate-200 bg-white text-slate-400'
                          }`}
                        >
                          {step.icon}
                        </motion.div>
                        <div>
                          <p
                            className={`text-sm font-bold ${
                              isReached ? step.activeText : 'text-slate-400'
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl bg-[#F4F7FC] p-5">
              <p className="text-xs font-semibold text-slate-500">Deskripsi Pengaduan</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1E2A4A]">
                {foundReport.description}
              </p>
            </div>

            {/* Humas Response Box */}
            <div className="rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-[#1E2A4A]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E2A4A] text-white">
                    <MessageSquareQuote className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold">Tanggapan Humas</h3>
                    <p className="text-xs text-slate-500">
                      {foundReport.humasRespondedAt
                        ? `${foundReport.humasOfficer || 'Petugas Humas'} · ${formatIndonesianDate(
                            foundReport.humasRespondedAt
                          )}`
                        : 'Komunikasi resmi dari instansi'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-sm leading-relaxed text-[#1E2A4A]">
                {foundReport.humasResponse ? (
                  <p>{foundReport.humasResponse}</p>
                ) : (
                  <p className="italic text-slate-500">
                    Belum ada tanggapan resmi dari Humas. Laporan Anda sedang dalam antrean
                    peninjauan petugas.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Satisfaction Rating Section (Only when status === 'Selesai') */}
          {foundReport.status === 'Selesai' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-emerald-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-emerald-900/5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                  <Star className="h-6 w-6 fill-amber-500 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1E2A4A]">Penilaian Kepuasan Layanan</h3>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Laporan telah selesai ditangani. Berikan rating 1–5 bintang dan komentar Anda.
                  </p>
                </div>
              </div>

              {ratingSavedNotice && (
                <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Terima kasih! Penilaian kepuasan Anda telah disimpan.</span>
                </div>
              )}

              <form onSubmit={handleRatingSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-600">
                    Pilih Rating Bintang (1 - 5)
                  </p>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= (hoverStars || stars);
                      return (
                        <button
                          key={value}
                          type="button"
                          onMouseEnter={() => setHoverStars(value)}
                          onMouseLeave={() => setHoverStars(0)}
                          onClick={() => {
                            setStars(value);
                            setRatingError('');
                          }}
                          aria-label={`Beri ${value} bintang`}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 transition-all hover:scale-110 active:scale-95"
                        >
                          <Star
                            className={`h-6 w-6 transition-colors ${
                              active
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                    {stars > 0 && (
                      <span className="ml-2 text-sm font-bold text-[#1E2A4A] tabular-nums">
                        {stars} / 5
                      </span>
                    )}
                  </div>
                </div>

                <FloatingTextarea
                  id="rating-comment"
                  label="Komentar Kepuasan Anda"
                  icon={<MessageSquareQuote className="h-4 w-4" />}
                  value={ratingComment}
                  rows={3}
                  onChange={(e) => {
                    setRatingComment(e.target.value);
                    if (ratingError) setRatingError('');
                  }}
                />

                {ratingError && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{ratingError}</span>
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E2A4A] to-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-110 active:scale-[0.98]"
                  >
                    <Send className="h-4 w-4" />
                    <span>{foundReport.rating ? 'Perbarui Penilaian' : 'Kirim Penilaian'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
};
