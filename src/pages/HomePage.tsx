import React from 'react';
import { motion } from 'motion/react';
import {
  MessageSquareWarning,
  Lightbulb,
  SearchCheck,
  ArrowRight,
  FileText,
  CheckCircle2,
  Star,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { AppPage, Report, User } from '../types';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { StatusBadge } from '../components/StatusBadge';
import { formatIndonesianDate } from '../storage';

interface HomePageProps {
  user: User;
  reports: Report[];
  stats: {
    totalReports: number;
    completedReports: number;
    avgSatisfaction: number;
    ratedCount: number;
  };
  onNavigate: (page: AppPage) => void;
  onInspectReport: (reportId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  reports,
  stats,
  onNavigate,
  onInspectReport,
}) => {
  const menuCards = [
    {
      id: 'complaint' as AppPage,
      title: 'Pengaduan',
      description:
        'Laporkan kendala infrastruktur, kebersihan, keamanan, atau layanan publik dengan nomor tiket otomatis.',
      cta: 'Buat Pengaduan',
      icon: <MessageSquareWarning className="h-7 w-7 text-white" />,
      cardGradient: 'from-[#FFF4F4] via-white to-[#FFE8E8]',
      borderColor: 'border-[#FF6B6B]/25 hover:border-[#FF6B6B]/60',
      iconBg: 'from-[#FF6B6B] to-[#F43F5E]',
      shadowColor: 'shadow-[#FF6B6B]/15 hover:shadow-[#FF6B6B]/25',
      ctaText: 'text-[#E11D48]',
    },
    {
      id: 'aspiration' as AppPage,
      title: 'Aspirasi',
      description:
        'Sampaikan kritik membangun dan saran inovatif Anda untuk meningkatkan mutu pelayanan instansi.',
      cta: 'Kirim Aspirasi',
      icon: <Lightbulb className="h-7 w-7 text-white" />,
      cardGradient: 'from-[#FFFBEB] via-white to-[#FEF3C7]/70',
      borderColor: 'border-amber-300/50 hover:border-amber-400',
      iconBg: 'from-[#F59E0B] to-[#EA580C]',
      shadowColor: 'shadow-amber-500/15 hover:shadow-amber-500/25',
      ctaText: 'text-amber-700',
    },
    {
      id: 'status' as AppPage,
      title: 'Cek Status',
      description:
        'Pantau progres laporan Anda secara transparan, baca tanggapan Humas, dan berikan penilaian kepuasan.',
      cta: 'Lacak Laporan',
      icon: <SearchCheck className="h-7 w-7 text-white" />,
      cardGradient: 'from-[#ECFDF5] via-white to-[#CCFBF1]/70',
      borderColor: 'border-emerald-300/50 hover:border-emerald-400',
      iconBg: 'from-[#10B981] to-[#0D9488]',
      shadowColor: 'shadow-emerald-500/15 hover:shadow-emerald-500/25',
      ctaText: 'text-emerald-700',
    },
  ];

  const userReports = reports.filter((r) => r.userId === user.id);
  const displayReports = (userReports.length > 0 ? userReports : reports).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-8">
      {/* Hero Section with Gradient Navy */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E2A4A] via-[#233768] to-[#2563EB] p-6 sm:p-10 text-white shadow-xl shadow-[#1E2A4A]/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-[#FF6B6B]/20 blur-2xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-blue-200">
              SuaraPublik · Portal Layanan Masyarakat
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-4xl font-bold tracking-tight text-balance">
              Halo, {user.name}!
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Pilih layanan di bawah ini untuk menyampaikan pengaduan, mengirimkan aspirasi,
              atau memantau tindak lanjut laporan Anda.
            </p>
          </div>

          {user.role === 'humas' && (
            <button
              type="button"
              onClick={() => onNavigate('humas')}
              className="inline-flex items-center justify-center gap-2 self-start lg:self-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#1E2A4A] shadow-lg transition-all hover:bg-blue-50 active:scale-[0.97] whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
              <span>Buka Panel Humas</span>
            </button>
          )}
        </div>

        {/* Animated Statistics Row */}
        <div className="relative z-10 mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 sm:p-5 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-blue-100">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-blue-100/80">Jumlah Laporan</p>
              <p className="mt-0.5 text-2xl sm:text-3xl font-bold text-white">
                <AnimatedCounter value={stats.totalReports} />
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 sm:p-5 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-blue-100/80">Laporan Selesai</p>
              <p className="mt-0.5 text-2xl sm:text-3xl font-bold text-white">
                <AnimatedCounter value={stats.completedReports} />
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 sm:p-5 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-200">
              <Star className="h-6 w-6 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <p className="text-xs font-medium text-blue-100/80">Rata-rata Kepuasan</p>
              <p className="mt-0.5 text-2xl sm:text-3xl font-bold text-white">
                <AnimatedCounter
                  value={stats.avgSatisfaction}
                  decimals={1}
                  suffix=" / 5"
                />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Big Interactive Menu Cards */}
      <section aria-labelledby="menu-layanan-heading">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 id="menu-layanan-heading" className="text-lg sm:text-xl font-bold text-[#1E2A4A]">
              Pilih Menu Layanan
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Akses cepat pengaduan masalah, penyampaian aspirasi, dan pelacakan status
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuCards.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              onClick={() => onNavigate(card.id)}
              className={`group relative flex flex-col justify-between rounded-3xl border bg-gradient-to-br ${card.cardGradient} ${card.borderColor} p-6 sm:p-7 text-left shadow-lg ${card.shadowColor} transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98]`}
            >
              <div>
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.iconBg} shadow-md transition-transform duration-300 group-hover:scale-110`}
                >
                  {card.icon}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#1E2A4A]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
              </div>

              <div className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${card.ctaText}`}>
                <span>{card.cta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Recent Tickets Preview for Instant Navigation */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1E2A4A]">
              {userReports.length > 0 ? 'Laporan Anda Terbaru' : 'Aktivitas Laporan Publik Terbaru'}
            </h2>
            <p className="text-xs text-slate-500">
              Klik salah satu laporan untuk langsung memeriksa detail status dan tanggapan Humas
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('status')}
            className="self-start sm:self-auto text-xs sm:text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
          >
            Cari dengan Nomor Laporan →
          </button>
        </div>

        {displayReports.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            Belum ada laporan masuk. Mulai dengan membuat pengaduan pertama Anda.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {displayReports.map((rep) => (
              <button
                key={rep.id}
                type="button"
                onClick={() => onInspectReport(rep.id)}
                className="flex w-full flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 text-left transition-colors hover:bg-slate-50/80 rounded-xl px-2 -mx-2"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-code font-bold text-[#1E2A4A]">{rep.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rep.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatIndonesianDate(rep.createdAt)}</span>
                  </div>
                  <p className="mt-1 font-semibold text-sm sm:text-base text-[#1E2A4A] truncate">
                    {rep.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{rep.location}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={rep.status} size="sm" />
                  <ArrowRight className="h-4 w-4 text-slate-400 hidden sm:block" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
