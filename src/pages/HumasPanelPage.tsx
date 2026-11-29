import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Search,
  Star,
  CheckCircle2,
  FileText,
  Lightbulb,
  MessageSquareQuote,
  Save,
  MapPin,
  User as UserIcon,
  Lock,
  AlertCircle,
} from 'lucide-react';
import { Aspiration, Report, ReportStatus, User } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { FloatingInput, FloatingTextarea } from '../components/FloatingInput';
import {
  formatIndonesianDate,
  loginAccount,
  updateReportByHumas,
} from '../storage';

interface HumasPanelPageProps {
  user: User;
  reports: Report[];
  aspirations: Aspiration[];
  stats: {
    totalReports: number;
    completedReports: number;
    inProgressReports: number;
    receivedReports: number;
    avgSatisfaction: number;
    ratedCount: number;
  };
  onBackHome: () => void;
  onDataUpdated: () => void;
  onHumasAuthenticated: (humasUser: User) => void;
}

export const HumasPanelPage: React.FC<HumasPanelPageProps> = ({
  user,
  reports,
  aspirations,
  stats,
  onBackHome,
  onDataUpdated,
  onHumasAuthenticated,
}) => {
  const [activeTab, setActiveTab] = useState<'reports' | 'aspirations'>('reports');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ReportStatus>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedReportId, setSelectedReportId] = useState<string>(reports[0]?.id || '');
  const activeReport = reports.find((r) => r.id === selectedReportId) || reports[0] || null;

  const [editStatus, setEditStatus] = useState<ReportStatus>(activeReport?.status || 'Diterima');
  const [editResponse, setEditResponse] = useState<string>(activeReport?.humasResponse || '');
  const [savedToast, setSavedToast] = useState('');

  // Inline Humas login gate if a citizen somehow opens this route
  const [humasUserInput, setHumasUserInput] = useState('');
  const [humasPassInput, setHumasPassInput] = useState('');
  const [humasAuthError, setHumasAuthError] = useState('');

  const handleSelectReport = (rep: Report) => {
    setSelectedReportId(rep.id);
    setEditStatus(rep.status);
    setEditResponse(rep.humasResponse || '');
    setSavedToast('');
  };

  const handleSaveReportUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReport) return;

    const updated = updateReportByHumas(activeReport.id, {
      status: editStatus,
      humasResponse: editResponse,
    });

    if (updated) {
      onDataUpdated();
      setSavedToast(`Perubahan untuk ${activeReport.id} berhasil disimpan.`);
      setTimeout(() => setSavedToast(''), 3000);
    }
  };

  const handleInlineHumasLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (humasUserInput.trim().toLowerCase() !== 'humas') {
      setHumasAuthError('Username petugas Humas harus "humas".');
      return;
    }
    const res = loginAccount(humasUserInput, humasPassInput);
    if (!res.ok || !res.user) {
      setHumasAuthError(res.error || 'Kredensial Humas tidak valid.');
      return;
    }
    setHumasAuthError('');
    onHumasAuthenticated(res.user);
  };

  if (user.role !== 'humas') {
    return (
      <div className="mx-auto max-w-lg px-4 py-10">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2A4A] shadow-sm hover:bg-slate-50 min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E2A4A] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1E2A4A]">Login Panel Humas</h1>
              <p className="text-xs text-slate-500">Khusus petugas Humas terotorisasi</p>
            </div>
          </div>

          {humasAuthError && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{humasAuthError}</span>
            </div>
          )}

          <form onSubmit={handleInlineHumasLogin} className="mt-6 space-y-4">
            <FloatingInput
              id="humas-gate-user"
              label="Username Humas"
              icon={<UserIcon className="h-4 w-4" />}
              value={humasUserInput}
              onChange={(e) => setHumasUserInput(e.target.value)}
            />
            <FloatingInput
              id="humas-gate-pass"
              type="password"
              label="Kata Sandi"
              icon={<Lock className="h-4 w-4" />}
              value={humasPassInput}
              onChange={(e) => setHumasPassInput(e.target.value)}
            />
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-2xl bg-[#1E2A4A] text-sm font-semibold text-white hover:bg-[#283862] transition-colors"
            >
              Masuk ke Panel Humas
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredReports = reports.filter((r) => {
    const matchStatus = statusFilter === 'Semua' || r.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.reporterName.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const filteredAspirations = aspirations.filter((a) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      a.id.toLowerCase().includes(q) ||
      a.senderName.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2A4A] shadow-sm transition-all hover:bg-slate-50 active:scale-[0.97] min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1E2A4A]">
          <ShieldCheck className="h-5 w-5 text-[#2563EB]" />
          <span>Panel Humas · Manajemen Pengaduan &amp; Aspirasi</span>
        </div>
      </div>

      {/* Humas KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Pengaduan</p>
          <p className="mt-1 text-2xl font-bold text-[#1E2A4A]">
            <AnimatedCounter value={stats.totalReports} />
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Dalam Proses</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">
            <AnimatedCounter value={stats.inProgressReports} />
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Selesai Ditangani</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">
            <AnimatedCounter value={stats.completedReports} />
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm">
          <p className="text-xs font-medium text-amber-800">Rata-rata Kepuasan</p>
          <div className="mt-1 flex items-center gap-2">
            <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
            <p className="text-2xl font-bold text-[#1E2A4A]">
              <AnimatedCounter value={stats.avgSatisfaction} decimals={1} suffix=" / 5" />
            </p>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
            Dari {stats.ratedCount} penilaian warga
          </p>
        </div>
      </div>

      {/* Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('reports')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'reports'
                ? 'bg-[#1E2A4A] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#1E2A4A]'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Pengaduan ({reports.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('aspirations')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'aspirations'
                ? 'bg-[#1E2A4A] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#1E2A4A]'
            }`}
          >
            <Lightbulb className="h-4 w-4" />
            <span>Aspirasi ({aspirations.length})</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {activeTab === 'reports' && (
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
              {(['Semua', 'Diterima', 'Diproses', 'Selesai'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    statusFilter === st
                      ? 'bg-white text-[#1E2A4A] shadow-sm'
                      : 'text-slate-600 hover:text-[#1E2A4A]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}

          <div className="relative min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor atau judul..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-2 text-xs sm:text-sm text-[#1E2A4A] outline-none focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      {activeTab === 'reports' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Reports List */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="text-sm font-bold text-[#1E2A4A]">Daftar Laporan Masuk</h2>
            </div>
            {filteredReports.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Tidak ada laporan yang sesuai filter.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
                {filteredReports.map((rep) => {
                  const isSelected = activeReport?.id === rep.id;
                  return (
                    <button
                      key={rep.id}
                      type="button"
                      onClick={() => handleSelectReport(rep)}
                      className={`w-full px-5 py-4 text-left transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-code text-xs font-bold text-[#2563EB]">
                          {rep.id}
                        </span>
                        <StatusBadge status={rep.status} size="sm" />
                      </div>
                      <p className="mt-1.5 font-semibold text-sm text-[#1E2A4A] line-clamp-1">
                        {rep.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>{rep.reporterName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rep.category}</span>
                        {rep.rating && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {rep.rating.stars}
                            </span>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Editor Pane */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
            {activeReport ? (
              <form onSubmit={handleSaveReportUpdate} className="space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-sm font-bold text-[#2563EB]">
                      {activeReport.id}
                    </span>
                    <StatusBadge status={activeReport.status} size="sm" />
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#1E2A4A]">{activeReport.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <UserIcon className="h-3.5 w-3.5" />
                      {activeReport.reporterName}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {activeReport.location}
                    </span>
                  </div>
                  <p className="mt-3 rounded-2xl bg-[#F4F7FC] p-3.5 text-xs sm:text-sm leading-relaxed text-slate-700">
                    {activeReport.description}
                  </p>
                </div>

                {/* Status Selector */}
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-600">Ubah Status Laporan</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Diterima', 'Diproses', 'Selesai'] as ReportStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setEditStatus(st)}
                        className={`min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                          editStatus === st
                            ? st === 'Diterima'
                              ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                              : st === 'Diproses'
                                ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                                : 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tanggapan Humas */}
                <FloatingTextarea
                  id="humas-response-input"
                  label="Tulis Tanggapan Resmi Humas"
                  icon={<MessageSquareQuote className="h-4 w-4" />}
                  value={editResponse}
                  rows={4}
                  onChange={(e) => setEditResponse(e.target.value)}
                />

                {savedToast && (
                  <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{savedToast}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E2A4A] to-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/20 transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Save className="h-4 w-4" />
                  <span>Simpan Status &amp; Tanggapan</span>
                </button>

                {/* Citizen rating preview if available */}
                {activeReport.rating && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900">
                        Penilaian Kepuasan Warga
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= activeReport.rating!.stars
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-700">{activeReport.rating.comment}</p>
                  </div>
                )}
              </form>
            ) : (
              <div className="py-12 text-center text-sm text-slate-500">
                Pilih salah satu laporan di sebelah kiri untuk menindaklanjuti.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Aspirations Tab */
        <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-sm font-bold text-[#1E2A4A]">Daftar Aspirasi Masyarakat</h2>
          </div>
          {filteredAspirations.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Belum ada aspirasi yang sesuai pencarian.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredAspirations.map((asp) => (
                <div key={asp.id} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-code font-bold text-[#1E2A4A]">{asp.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1E2A4A]">{asp.senderName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{asp.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatIndonesianDate(asp.createdAt)}</span>
                    </div>
                    <span
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        asp.type === 'Kritik'
                          ? 'border-rose-200 bg-rose-50 text-rose-700'
                          : 'border-amber-200 bg-amber-50 text-amber-800'
                      }`}
                    >
                      {asp.type}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1E2A4A]">{asp.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
